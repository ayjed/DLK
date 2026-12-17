<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Enquiry;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

class EnquiryController extends Controller
{
    public function submit(Request $request, string $kind)
    {
        abort_unless(in_array($kind, ['quote', 'contact'], true), 404);
        $data = $request->validate([
            'name' => 'required|string|max:120', 'email' => 'required|email|max:254',
            'phone' => ($kind === 'quote' ? 'required' : 'nullable').'|string|max:32|regex:/^[+\d()\s.-]+$/',
            'organisation' => 'nullable|string|max:160', 'message' => ($kind === 'contact' ? 'required' : 'nullable').'|string|max:1500',
            'subject' => ($kind === 'contact' ? 'required' : 'nullable').'|string|max:150',
            'delivery_location' => ($kind === 'quote' ? 'required' : 'nullable').'|string|max:180',
            'channel' => 'required|in:website,whatsapp', 'website' => 'nullable|max:0',
            'cart_items' => 'nullable|string|max:30000', 'category' => 'nullable|string|max:255',
            'product' => 'nullable|string|max:255', 'quantity' => 'nullable|integer|min:1|max:99999',
            'customisation' => 'nullable|array', 'customisation.*' => 'in:Logo embroidery,Logo print,Custom colours,Custom sizes',
        ]);
        $items = [];
        if ($kind === 'quote') {
            $cart = json_decode($data['cart_items'] ?? '[]', true);
            if (! is_array($cart) || count($cart) > 100) {
                return back()->withErrors(['cart_items' => 'Invalid cart selection.'])->withInput();
            }
            $seen = [];
            foreach ($cart as $item) {
                if (! is_array($item) || ! is_string($item['slug'] ?? null) || ! is_int($item['quantity'] ?? null) || $item['quantity'] < 1 || $item['quantity'] > 99999 || isset($seen[$item['slug']])) {
                    return back()->withErrors(['cart_items' => 'Review your cart quantities.'])->withInput();
                }
                $product = Product::published()->where('slug', $item['slug'])->first();
                if (! $product) {
                    return back()->withErrors(['cart_items' => 'A selected product is unavailable.'])->withInput();
                }
                $seen[$item['slug']] = true;
                $items[] = ['slug' => $product->slug, 'name' => $product->name, 'quantity' => $item['quantity']];
            }
            if (! $items) {
                $selected = ! empty($data['product']) ? Product::published()->where('slug', $data['product'])->first() : Category::where('slug', $data['category'] ?? '')->first();
                if (! $selected || empty($data['quantity'])) {
                    return back()->withErrors(['category' => 'Select a product or category and quantity.'])->withInput();
                }
                $items[] = ['slug' => $selected->slug, 'name' => $selected->name, 'quantity' => (int) $data['quantity']];
            }
        }
        $reference = 'DLK-'.strtoupper(Str::random(10));
        $lines = ["DLK {$kind} enquiry", "Reference: {$reference}", "Name: {$data['name']}", "Email: {$data['email']}"];
        foreach (['phone' => 'Phone', 'organisation' => 'Organisation', 'subject' => 'Subject', 'delivery_location' => 'Delivery location'] as $key => $label) {
            if (! empty($data[$key])) {
                $lines[] = "{$label}: {$data[$key]}";
            }
        }
        foreach ($items as $item) {
            $lines[] = $item['name'].' × '.$item['quantity'];
        }
        if (! empty($data['customisation'])) {
            $lines[] = 'Customisation: '.implode(', ', $data['customisation']);
        }
        if (! empty($data['message'])) {
            $lines[] = $data['message'];
        }
        $message = implode("\n", $lines);
        $enquiry = Enquiry::create([
            'reference' => $reference, 'kind' => $kind, 'channel' => $data['channel'], 'name' => $data['name'], 'email' => $data['email'], 'phone' => $data['phone'] ?? null,
            'organisation' => $data['organisation'] ?? null, 'message' => $message, 'items' => $items, 'status' => 'new',
        ]);
        $mailSent = false;
        if ($data['channel'] === 'website' && config('mail.default') === 'smtp') {
            try {
                Mail::raw($message, fn ($mail) => $mail->to(config('dlk.email'))->replyTo($data['email'])->subject("DLK enquiry {$enquiry->reference}"));
                $mailSent = true;
            } catch (\Throwable $exception) {
                report($exception);
            }
        }

        return redirect()->back()->with('enquiry_result', [
            'reference' => $reference, 'channel' => $data['channel'], 'message' => $message, 'mail_sent' => $mailSent,
            'whatsapp' => 'https://wa.me/'.preg_replace('/\D/', '', config('dlk.whatsapp')).'?text='.rawurlencode($message),
            'email' => 'mailto:'.config('dlk.email').'?subject='.rawurlencode("DLK enquiry {$reference}").'&body='.rawurlencode($message),
        ]);
    }
}

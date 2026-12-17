<?php

namespace Tests\Feature;

use App\Models\Enquiry;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class QuotationWorkflowTest extends TestCase
{
    use RefreshDatabase;

    public function test_staff_can_assign_note_send_and_record_a_response_without_exposing_prices(): void
    {
        $staff = User::factory()->create();
        $staff->forceFill(['is_admin' => true])->save();
        $other = User::factory()->create();
        $enquiry = Enquiry::create([
            'reference' => 'DLK-TEST', 'kind' => 'quote', 'channel' => 'website',
            'name' => 'Synthetic buyer', 'email' => 'buyer@example.test', 'message' => 'Please quote.',
            'items' => [['name' => 'Boots', 'quantity' => 2]],
        ]);
        $base = '/admin/enquiries/'.$enquiry->id;
        $this->get($base)->assertRedirect('/admin/login');
        $this->actingAs($other)->get($base)->assertForbidden();
        $this->actingAs($staff)->patch($base.'/assignment', ['assigned_to' => $other->id])->assertSessionHasErrors('assigned_to');
        $this->patch($base.'/assignment', ['assigned_to' => $staff->id])->assertSessionHasNoErrors();
        $this->post($base.'/notes', ['body' => 'Internal margin discussion'])->assertSessionHasNoErrors();
        $this->get($base)->assertOk()->assertSee('Internal margin discussion');
        $this->get($base.'/quotations/create')->assertOk()->assertSee('Boots');

        $fields = [
            'items' => [['description' => 'Boots', 'quantity' => 2, 'unit_price' => '1300.55']],
            'valid_until' => today()->addWeek()->toDateString(),
            'terms' => 'Delivery included.',
        ];
        $this->post($base.'/quotations', $fields)->assertRedirect($base);
        $quote = $enquiry->quotations()->firstOrFail();
        $this->assertSame(260110, $quote->total_minor);
        $url = $base.'/quotations/'.$quote->id;
        $this->get($url)->assertOk()->assertSee('2,601.10');
        $this->post($url.'/send')->assertSessionHasErrors('send');
        $this->assertSame('draft', $quote->fresh()->status);

        config(['mail.default' => 'smtp', 'mail.mailers.smtp' => ['transport' => 'array']]);
        $this->post($url.'/send')->assertSessionHasNoErrors();
        $this->assertSame('sent', $quote->fresh()->status);
        $transport = Mail::mailer('smtp')->getSymfonyTransport();
        $email = $transport->messages()->sole()->getOriginalMessage();
        $this->assertSame('buyer@example.test', $email->getTo()[0]->getAddress());
        $this->assertStringContainsString('NGN 2,601.10', $email->getHtmlBody());
        $this->assertStringNotContainsString('Internal margin discussion', $email->getHtmlBody());
        $this->post($url.'/send')->assertSessionHasErrors('send');
        $this->assertCount(1, $transport->messages());
        $this->put($url, $fields)->assertConflict();

        $this->post($url.'/response', ['response' => 'revision_requested', 'response_note' => 'Customer called to request another size.'])->assertSessionHasNoErrors();
        $this->assertSame('revision_requested', $quote->fresh()->status);
        $this->assertSame($staff->id, $quote->fresh()->responded_by);
        $this->post($url.'/response', ['response' => 'accepted', 'response_note' => 'Duplicate update'])->assertConflict();
        $this->post($base.'/quotations', $fields)->assertRedirect($base);
        $this->assertCount(2, $enquiry->quotations);
        $this->get('/shop')->assertOk()->assertDontSee('2,601.10');
    }
}

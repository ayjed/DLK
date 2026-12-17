<fieldset class="panel" data-quote-line>
    <legend>Line item</legend>
    <label>Description<input required maxlength="255" name="items[{{ $index }}][description]" value="{{ $item['description'] ?? '' }}"></label>
    <div class="fields">
        <label>Quantity<input required type="number" min="1" max="99999" name="items[{{ $index }}][quantity]" value="{{ $item['quantity'] ?? 1 }}"></label>
        <label>Unit price (NGN)<input required type="number" min="0" max="99999999.99" step="0.01" name="items[{{ $index }}][unit_price]" value="{{ $item['unit_price'] ?? '' }}"></label>
    </div>
    <button type="button" data-remove-line class="btn secondary">Remove line</button>
</fieldset>

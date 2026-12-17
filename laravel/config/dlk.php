<?php

return [
    'site_url' => rtrim(env('DLK_SITE_URL', 'https://dlk.com.ng'), '/'),
    'indexing' => env('DLK_SEARCH_INDEXING', false),
    'email' => env('DLK_CONTACT_EMAIL', 'dlkcs.info@gmail.com'),
    'whatsapp' => env('DLK_WHATSAPP_NUMBER', '2347039863757'),
];

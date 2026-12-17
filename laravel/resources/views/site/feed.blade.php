{!! '<'.'?xml version="1.0" encoding="UTF-8"?>' !!}
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
    <channel>
        <title>DLK Clothing Signatures Limited – Press</title>
        <link>{{ config('dlk.site_url') }}/blog</link>
        <description>Factory news and updates from DLK in Lugbe, Abuja</description>
        <language>en-NG</language>
        <atom:link href="{{ config('dlk.site_url') }}/feed.xml" rel="self" type="application/rss+xml"/>
        @foreach($posts as $post)
            <item>
                <title>{{ $post->title }}</title>
                <link>{{ config('dlk.site_url') }}/blog/{{ $post->slug }}</link>
                <guid isPermaLink="true">{{ config('dlk.site_url') }}/blog/{{ $post->slug }}</guid>
                <description>{{ $post->summary }}</description>
                <pubDate>{{ $post->published_at->toRfc2822String() }}</pubDate>
            </item>
        @endforeach
    </channel>
</rss>

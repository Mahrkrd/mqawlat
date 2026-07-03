<!DOCTYPE html>
<html lang="{{ $locale ?? 'ar' }}" dir="{{ $dir ?? 'rtl' }}" @class(['dark' => ($appearance ?? 'dark') != 'light'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#050505">

        <script>
            (function() {
                const appearance = '{{ $appearance ?? "dark" }}';
                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    document.documentElement.classList.toggle('dark', prefersDark);
                }
            })();
        </script>

        <style>
            html { background-color: #050505; }
            html:not(.dark) { background-color: #faf8f3; }
        </style>

        @php
            $client = \Illuminate\Support\Facades\Auth::guard('web')->user()?->client
                ?? \Illuminate\Support\Facades\Auth::guard('customer')->user()?->client;
            $faviconUrl = $client?->favicon ? asset('storage/' . $client->favicon) : null;
        @endphp

        @if($faviconUrl)
            <link rel="icon" href="{{ $faviconUrl }}" type="image/x-icon">
        @else
            <link rel="icon" href="/favicon.ico" sizes="any">
            <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        @endif
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">

        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=vazirmatn:400,500,600,700,800|ibm-plex-sans-arabic:400,500,600,700" rel="stylesheet" />

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ config('app.name', 'Dilwar') }}</title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>

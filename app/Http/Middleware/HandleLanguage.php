<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\View;
use Symfony\Component\HttpFoundation\Response;

class HandleLanguage
{
    /**
     * Languages the UI supports. Keep in sync with resources/js/lib/i18n.ts.
     *
     * @var list<string>
     */
    public const SUPPORTED = ['ar', 'ckb', 'en'];

    /**
     * Languages that render right-to-left.
     *
     * @var list<string>
     */
    public const RTL = ['ar', 'ckb'];

    public const DEFAULT = 'ar';

    /**
     * Resolve the UI language from the `app_language` cookie and expose it to
     * both the Blade root view (for the initial <html lang/dir>) and the app.
     *
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $locale = $request->cookie('app_language');

        if (! in_array($locale, self::SUPPORTED, true)) {
            $locale = self::DEFAULT;
        }

        App::setLocale($locale);

        View::share('locale', $locale);
        View::share('dir', in_array($locale, self::RTL, true) ? 'rtl' : 'ltr');

        return $next($request);
    }
}

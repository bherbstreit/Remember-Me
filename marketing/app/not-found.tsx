import { Header } from '../components/site';

export default function NotFound() {
  return <><Header /><main id="main" tabIndex={-1} className="reading">
    <h1>Page not found</h1><p><a href="/">Return home</a></p>
  </main></>;
}

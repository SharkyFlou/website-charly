import { Trans } from 'react-i18next';
import ExternalLink from './ExternalLink';

type Props = { textKey: string; links?: Record<string, string> };

// Affiche une traduction qui contient des liens : "au <cnam>CNAM</cnam>" avec links={{ cnam: url }}.
function RichText({ textKey, links = {} }: Props) {
  const components = Object.fromEntries(
    Object.entries(links).map(([name, href]) => [name, <ExternalLink key={name} href={href} />])
  );
  return <Trans i18nKey={textKey} components={components} />;
}

export default RichText;

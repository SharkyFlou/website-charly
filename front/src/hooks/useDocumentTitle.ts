import { useEffect } from 'react';

const SITE_NAME = 'Charly FLU';

export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = `${title} | ${SITE_NAME}`;
  }, [title]);
}

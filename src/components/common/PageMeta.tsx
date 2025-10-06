import { useEffect } from 'react';

type PageMetaProps = {
  title: string;
  description?: string;
};

export const PageMeta = ({ title, description }: PageMetaProps) => {
  useEffect(() => {
    document.title = title;

    if (!description) {
      return;
    }

    let descriptionTag = document.head.querySelector('meta[name="description"]') as HTMLMetaElement | null;

    if (!descriptionTag) {
      descriptionTag = document.createElement('meta');
      descriptionTag.setAttribute('name', 'description');
      document.head.appendChild(descriptionTag);
    }

    descriptionTag.setAttribute('content', description);
  }, [title, description]);

  return null;
};

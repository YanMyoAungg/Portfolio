import { MDXRemote } from 'next-mdx-remote/rsc';
import type { AnchorHTMLAttributes, ImgHTMLAttributes } from 'react';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypePrettyCode from 'rehype-pretty-code';

const components = {
  a: ({ href = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const isExternal = href.startsWith('http');

    return (
      <a
        href={href}
        {...props}
        {...(isExternal
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      />
    );
  },
  img: (props: ImgHTMLAttributes<HTMLImageElement>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img {...props} loading="lazy" alt={props.alt ?? ''} />
  ),
};

export function MDXContent({ source }: { source: string }) {
  return (
    <div className="prose-retro">
      <MDXRemote
        source={source}
        components={components}
        options={{
          mdxOptions: {
            rehypePlugins: [
              rehypeSlug,
              [rehypeAutolinkHeadings, { behavior: 'wrap' }],
              [
                rehypePrettyCode,
                {
                  theme: 'github-dark-dimmed',
                  keepBackground: false,
                },
              ],
            ],
          },
        }}
      />
    </div>
  );
}

import type { BlogCollectionItem } from '@nuxt/content'

export const MOCK_POSTS: BlogCollectionItem[] = [
  {
    title: 'Post 1',
    createdAt: '2021-01-01',
    slug: 'post-1',
    tags: [
      { name: 'tag1', value: 'tag1' },
    ],
    description: 'Description 1',
    id: '1',
    published: true,
    order: 1,
    path: '/blog/post-1',
  } as BlogCollectionItem,
  {
    title: 'Post 2',
    createdAt: '2021-01-01',
    slug: 'post-2',
    tags: [
      { name: 'tag1', value: 'tag1' },
    ],
    description: 'Description 2',
    id: '2',
    published: true,
    order: 2,
    path: '/blog/post-2',
  } as BlogCollectionItem,
  {
    title: 'Post 3',
    createdAt: '2021-01-01',
    slug: 'post-3',
    tags: [
      { name: 'tag1', value: 'tag1' },
    ],
    description: 'Description 3',
    id: '3',
    published: true,
    order: 3,
    path: '/blog/post-3',
  } as BlogCollectionItem,
  {
    title: 'Post 4',
    createdAt: '2021-01-01',
    slug: 'post-4',
    tags: [
      { name: 'tag1', value: 'tag1' },
    ],
    description: 'Description 4',
    id: '4',
    published: true,
    order: 4,
    path: '/blog/post-4',
  } as BlogCollectionItem,
  {
    title: 'Post 5',
    createdAt: '2021-01-01',
    slug: 'post-5',
    tags: [
      { name: 'tag1', value: 'tag1' },
    ],
    description: 'Description 5',
    id: '5',
    published: true,
    order: 5,
    path: '/blog/post-5',
  } as BlogCollectionItem,
  {
    title: 'Post 6',
    createdAt: '2021-01-01',
    slug: 'post-6',
    tags: [
      { name: 'tag1', value: 'tag1' },
    ],
    description: 'Description 6',
    id: '6',
    published: true,
    order: 6,
    path: '/blog/post-6',
  } as BlogCollectionItem,
]

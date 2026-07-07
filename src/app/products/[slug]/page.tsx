type Props = {
  params: { slug: string };
};

export default function ProductDetailPage({ params }: Props) {
  return <main>Product: {params.slug}</main>;
}

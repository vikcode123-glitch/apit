interface Props {
  title: string;
}

export default function PlaceholderPage({
  title
}: Props) {
  return (
    <section>
      <h1>{title}</h1>

      <div className="panel">
        This feature will be implemented in its
        corresponding milestone.
      </div>
    </section>
  );
}
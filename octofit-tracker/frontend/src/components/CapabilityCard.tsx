import { type ReactNode } from 'react';

type Props<T> = {
  title: string;
  description: string;
  emptyText: string;
  items: T[] | null;
  loading: boolean;
  error: string | null;
  renderItem: (item: T) => ReactNode;
};

export function CapabilityCard<T>({
  title,
  description,
  emptyText,
  items,
  loading,
  error,
  renderItem,
}: Props<T>) {
  return (
    <section className="card h-100">
      <div className="card-body">
        <h2 className="h4">{title}</h2>
        <p>{description}</p>
        {loading && <p role="status">Loading {title.toLowerCase()}...</p>}
        {!loading && error && <p role="alert">{error}</p>}
        {!loading && !error && items?.length === 0 && <p>{emptyText}</p>}
        {!loading && !error && items && items.length > 0 && (
          <ul className="list-unstyled mb-0">
            {items.map((item, index) => (
              <li className="mb-2" key={index}>{renderItem(item)}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

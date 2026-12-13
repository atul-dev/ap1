import { ButtonLink, EmptyState } from '../components/common/ui';

export function NotFoundPage() {
  return (
    <div className="py-10">
      <EmptyState title="This path doesn’t lead anywhere" icon="🧭" as="h1">
        <p>The page you were looking for does not exist.</p>
        <div className="mt-4">
          <ButtonLink to="/learn">Back to learning</ButtonLink>
        </div>
      </EmptyState>
    </div>
  );
}

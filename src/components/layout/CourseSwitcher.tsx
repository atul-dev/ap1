import { useLocation, useNavigate } from 'react-router-dom';
import { courseList, courseOfId } from '../../data/courses';
import { useCourse } from '../../progress/useCourse';
import { cx } from '../common/helpers';

/** Two-way switch between the courses. Progress is kept separately for each. */
export function CourseSwitcher({ className }: { className?: string }) {
  const course = useCourse();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const choose = (id: typeof course.id) => {
    course.setCourse(id);
    // A page about one item of the other course would be out of place: go to the dashboard.
    const item = pathname.match(/^\/(?:lesson|courses|word|grammar|conversations|assessment)\/([^/]+)/);
    if (item && courseOfId(decodeURIComponent(item[1])) !== id) navigate('/learn');
  };
  return (
    <div role="group" aria-label="Language you are learning" className={cx('inline-flex rounded-xl bg-stone-100 p-1 ring-1 ring-stone-200', className)}>
      {courseList.map((c) => {
        const active = c.id === course.id;
        return (
          <button
            key={c.id}
            type="button"
            onClick={() => choose(c.id)}
            aria-pressed={active}
            data-testid={`course-${c.id}`}
            className={cx(
              'rounded-lg px-2.5 py-1 text-sm font-semibold transition sm:px-3',
              active ? 'bg-white text-pine-800 shadow-sm ring-1 ring-stone-200' : 'text-stone-500 hover:text-stone-800',
            )}
          >
            {c.name}
          </button>
        );
      })}
    </div>
  );
}

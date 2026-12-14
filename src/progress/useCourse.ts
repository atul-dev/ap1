import { useCallback, useEffect, useRef } from 'react';
import { courseOfId, courses, type CourseId, type CourseInfo } from '../data/courses';
import { useProgress } from './ProgressContext';

/** The course the learner is studying, and a way to switch. */
export function useCourse(): CourseInfo & { setCourse: (id: CourseId) => void } {
  const { state, updateSettings } = useProgress();
  const setCourse = useCallback(
    (id: CourseId) => {
      if (id !== state.settings.course) updateSettings({ course: id });
    },
    [state.settings.course, updateSettings],
  );
  return { ...courses[state.settings.course], setCourse };
}

/**
 * Pages that show one item (a lesson, word, level…) switch the active course
 * to that item's course, so a shared link to a Nepali lesson opens the Nepali
 * course around it.
 */
export function useFollowCourse(id: string | undefined, exists: boolean) {
  const { state, updateSettings } = useProgress();
  const target = id && exists ? courseOfId(id) : null;
  const current = useRef(state.settings.course);
  useEffect(() => {
    current.current = state.settings.course;
  });
  // Runs when the item changes only, so switching course from the header
  // while on this page is not undone.
  useEffect(() => {
    if (target && target !== current.current) updateSettings({ course: target });
  }, [target, updateSettings]);
}

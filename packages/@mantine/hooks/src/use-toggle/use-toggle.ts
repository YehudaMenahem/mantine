import { useCallback, useReducer } from 'react';

const cycle = Symbol('use-toggle.cycle');

type UseToggleAction<T> = (value?: React.SetStateAction<T>) => void;
export type UseToggleReturnValue<T> = [T, UseToggleAction<T>];

export function useToggle<T = boolean>(
  options: readonly T[] = [false, true] as any
): UseToggleReturnValue<T> {
  const [[option], dispatch] = useReducer(
    (state: T[], action: React.SetStateAction<T> | typeof cycle) => {
      if (action === cycle) {
        return state.slice(1).concat(state.slice(0, 1));
      }

      const value = action instanceof Function ? action(state[0]) : action;
      const index = Math.abs(state.indexOf(value));

      return state.slice(index).concat(state.slice(0, index));
    },
    options as T[]
  );

  const toggle = useCallback((...args: [] | [React.SetStateAction<T>]) => {
    dispatch(args.length === 0 ? cycle : args[0]);
  }, []) as UseToggleAction<T>;

  return [option, toggle];
}

export namespace useToggle {
  export type ReturnValue<T> = UseToggleReturnValue<T>;
}

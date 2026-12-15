import { create } from "zustand";
import { persist } from "zustand/middleware";

interface OnboardingState {
  grade: string;
  program: string;
  phone: string;
  email: string;

  parentName: string;
  childName: string;

  trialDate: string;
  trialTime: string;

  confirmationResult: unknown | null;

  setGrade: (
    grade: string
  ) => void;

  setProgram: (
    program: string
  ) => void;

  setPhone: (
    phone: string
  ) => void;

  setEmail: (
    email: string
  ) => void;

  setParentName: (
    parentName: string
  ) => void;

  setChildName: (
    childName: string
  ) => void;

  setTrialDate: (
    trialDate: string
  ) => void;

  setTrialTime: (
    trialTime: string
  ) => void;

  setConfirmationResult: (
    result: unknown
  ) => void;

  reset: () => void;
}

const initialState = {
  grade: "",
  program: "",
  phone: "",
  email: "",

  parentName: "",
  childName: "",

  trialDate: "",
  trialTime: "",

  confirmationResult:
    null,
};

export const useOnboardingStore =
  create<OnboardingState>()(
    persist(
      (set) => ({
        ...initialState,

        setGrade: (
          grade
        ) =>
          set({
            grade,
          }),

        setProgram: (
          program
        ) =>
          set({
            program,
          }),

        setPhone: (
          phone
        ) =>
          set({
            phone,
          }),

        setEmail: (
          email
        ) =>
          set({
            email,
          }),

        setParentName: (
          parentName
        ) =>
          set({
            parentName,
          }),

        setChildName: (
          childName
        ) =>
          set({
            childName,
          }),

        setTrialDate: (
          trialDate
        ) =>
          set({
            trialDate,
          }),

        setTrialTime: (
          trialTime
        ) =>
          set({
            trialTime,
          }),

        setConfirmationResult:
          (
            confirmationResult
          ) =>
            set({
              confirmationResult,
            }),

        reset: () =>
          set(
            initialState
          ),
      }),
      {
        name:
          "quantids-onboarding",

        partialize:
          (state) => ({
            grade:
              state.grade,
            program:
              state.program,
            phone:
              state.phone,
            email:
              state.email,
            parentName:
              state.parentName,
            childName:
              state.childName,
            trialDate:
              state.trialDate,
            trialTime:
              state.trialTime,
          }),
      }
    )
  );
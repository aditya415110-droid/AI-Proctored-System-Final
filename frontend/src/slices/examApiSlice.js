import { apiSlice } from './apiSlice';

// Define the base URL for the exams API
const EXAMS_URL = '/api/users';

// Inject endpoints for the exam slice
export const examApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Get all exams
    getExams: builder.query({
      query: () => ({
        url: `${EXAMS_URL}/exam`,
        method: 'GET',
      }),
    }),
    // Create a new exam
    createExam: builder.mutation({
      query: (data) => ({
        url: `${EXAMS_URL}/exam`,
        method: 'POST',
        body: data,
      }),
    }),
    // Get questions for a specific exam
    getQuestions: builder.query({
      query: (examId) => ({
        url: `${EXAMS_URL}/exam/questions/${examId}`,
        method: 'GET',
      }),
    }),
    // Create a new question for an exam
    createQuestion: builder.mutation({
      query: (data) => ({
        url: `${EXAMS_URL}/exam/questions`,
        method: 'POST',
        body: data,
      }),
    }),

    //Delete an exam
    deleteExam: builder.mutation({
      query: (examId) => ({
        url: `${EXAMS_URL}/exam/${examId}`,
        method: 'POST',
        credentials: 'include',
      }),
    }),
    // Get all exam results (for teachers)
    getAllResults: builder.query({
      query: () => ({
        url: `${EXAMS_URL}/results/all`,
        method: 'GET',
      }),
    }),
    // Get results for a specific exam
    getResultsByExamId: builder.query({
      query: (examId) => ({
        url: `${EXAMS_URL}/results/exam/${examId}`,
        method: 'GET',
      }),
    }),
    // Toggle result visibility to students
    toggleResultVisibility: builder.mutation({
      query: (resultId) => ({
        url: `${EXAMS_URL}/results/${resultId}/toggle-visibility`,
        method: 'PUT',
      }),
    }),
  }),
});

// Export the generated hooks for each endpoint
export const {
  useGetExamsQuery,
  useCreateExamMutation,
  useGetQuestionsQuery,
  useCreateQuestionMutation,
  useDeleteExamMutation,
  useGetAllResultsQuery,
  useGetResultsByExamIdQuery,
  useToggleResultVisibilityMutation,
} = examApiSlice;

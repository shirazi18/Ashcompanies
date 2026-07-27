import axiosClient, { API_BASE_URL } from './axiosClient';

export const getCourseMaterialUrl = (slug) => `${API_BASE_URL}/courses/${slug}/material`;

export const getCourses = (params = {}) => axiosClient.get('/courses', { params }).then((res) => res.data);

export const getCourseBySlug = (slug) => axiosClient.get(`/courses/${slug}`).then((res) => res.data);

export const getAllCoursesAdmin = () => axiosClient.get('/courses/admin').then((res) => res.data);

export const createCourse = (payload) => axiosClient.post('/courses', payload).then((res) => res.data);

export const updateCourse = (id, payload) => axiosClient.put(`/courses/${id}`, payload).then((res) => res.data);

export const deleteCourse = (id) => axiosClient.delete(`/courses/${id}`).then((res) => res.data);

export const toggleCourseFeatured = (id) => axiosClient.patch(`/courses/${id}/feature`).then((res) => res.data);

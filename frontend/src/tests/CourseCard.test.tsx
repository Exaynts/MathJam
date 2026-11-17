import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import CourseCard from '../components/courses/CourseCard';
import { Course } from '../types';
import { test, expect } from 'vitest';

// Определить мок-объект, соответствующий интерфейсу Course
const mockCourse: Course = {
    course_id: 1,
    name: 'Математика для начинающих',
    price: 1500,
    discount: 20,
    discounted_price: 1200,
    rating: 4.8,
    status: 'published',
    description: 'Описание тестового курса',
    image: '/media/courses/math.jpg',
    category_title: 'Math',
    author_name: 'admin',
    created_at: new Date().toISOString(),
    created_by_id: 1,
};

test('CourseCard displays correct information', () => {
    render(
        <BrowserRouter>
            <CourseCard course={mockCourse} />
        </BrowserRouter>
    );

    // Проверить название курса
    expect(screen.getByText(/Математика для начинающих/i)).toBeInTheDocument();
    // Проверить значение цены курса
    expect(screen.getByText(/1200₽/)).toBeInTheDocument();
    expect(screen.getByText(/1500₽/)).toBeInTheDocument();
    expect(screen.getByText(/-20%/)).toBeInTheDocument();
});
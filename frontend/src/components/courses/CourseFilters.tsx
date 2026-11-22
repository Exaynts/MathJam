import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Category } from '../../types';
import styles from '../../styles/components/courses/CourseFilters.module.css';

interface CourseFiltersProps {
    selectedCategories?: number[];
    priceMin?: string;
    priceMax?: string;
    hasDiscount?: boolean;
    ratingMin?: string;
    ratingMax?: string;
    sortBy?: string;
    onCategoryChange: (id: number) => void;
    onPriceMinChange: (value: string) => void;
    onPriceMaxChange: (value: string) => void;
    onHasDiscountChange: (checked: boolean) => void;
    onRatingMinChange: (value: string) => void;
    onRatingMaxChange: (value: string) => void;
    onSortChange: (value: string) => void;
    onApplyFilters: () => void;
    onResetFilters: () => void;
}

/**
 * Отрисовать панель фильтрации курсов.
 */
const CourseFilters = ({
    selectedCategories = [],
    priceMin,
    priceMax,
    hasDiscount,
    ratingMin,
    ratingMax,
    sortBy,
    onCategoryChange,
    onPriceMinChange,
    onPriceMaxChange,
    onHasDiscountChange,
    onRatingMinChange,
    onRatingMaxChange,
    onSortChange,
    onApplyFilters,
    onResetFilters
}: CourseFiltersProps): React.JSX.Element => {
    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        const fetchCategories = async (): Promise<void> => {
            try {
                const response = await api.get<{ results: Category[] } | Category[]>('/categories/');
                // Обработать оба варианта ответа (с пагинацией и без)
                const categoriesData = 'results' in response.data ? response.data.results : response.data;
                setCategories(Array.isArray(categoriesData) ? categoriesData : []);
            } catch (error: any) {
                console.error('Error loading categories:', error);
                setCategories([]);
            }
        };
        fetchCategories();
    }, []);

    /**
     * Отфильтровать ввод, оставив только цифры и точку.
     */
    const filterNumberInput = (value: string, maxLength: number | null = null): string => {
        let filtered = value.replace(/[^\d.]/g, '');
        const dotCount = (filtered.match(/\./g) || []).length;

        // Оставить только первую точку
        if (dotCount > 1) filtered = filtered.slice(0, filtered.lastIndexOf('.'));

        // Ограничить длину
        if (maxLength && filtered.length > maxLength) filtered = filtered.slice(0, maxLength);

        return filtered;
    };

    const handlePriceMin = (e: React.ChangeEvent<HTMLInputElement>): void => {
        let val = filterNumberInput(e.target.value, 8);
        if (val === '.') val = '';
        onPriceMinChange(val);
    };

    const handlePriceMax = (e: React.ChangeEvent<HTMLInputElement>): void => {
        let val = filterNumberInput(e.target.value, 8);
        if (val === '.') val = '';
        onPriceMaxChange(val);
    };

    const handleRatingMin = (e: React.ChangeEvent<HTMLInputElement>): void => {
        let val = filterNumberInput(e.target.value, 4);
        if (val === '.') val = '';
        const num = parseFloat(val);
        if (!isNaN(num) && num > 5) val = '5';
        onRatingMinChange(val);
    };

    const handleRatingMax = (e: React.ChangeEvent<HTMLInputElement>): void => {
        let val = filterNumberInput(e.target.value, 4);
        if (val === '.') val = '';
        const num = parseFloat(val);
        if (!isNaN(num) && num > 5) val = '5';
        onRatingMaxChange(val);
    };

    /**
     * Проверить, выбрана ли категория.
     */
    const isSelected = (id: number): boolean => Array.isArray(selectedCategories) && selectedCategories.includes(id);

    return (
        <aside className={styles.filtersSidebar}>
            <h2 className={styles.title}>Filters</h2>

            <div className={styles.filterGroup}>
                <h3 className={styles.groupTitle}>Category</h3>
                <div className={styles.checkboxGroup}>
                    {categories.map(cat => (
                        <label key={cat.category_id} className={styles.checkboxLabel}>
                            <input
                                type="checkbox"
                                checked={isSelected(cat.category_id)}
                                onChange={() => onCategoryChange(cat.category_id)}
                            />
                            {cat.title}
                        </label>
                    ))}
                    {categories.length === 0 && <span className={styles.hint}>No categories</span>}
                </div>
            </div>

            <hr className={styles.divider} />

            <div className={styles.filterGroup}>
                <h3 className={styles.groupTitle}>Price (₽)</h3>
                <div className={styles.rangeGroup}>
                    <input
                        type="text"
                        placeholder="from"
                        value={priceMin}
                        onChange={handlePriceMin}
                        className={styles.rangeInput}
                        inputMode="decimal"
                    />
                    <span className={styles.rangeSeparator}>—</span>
                    <input
                        type="text"
                        placeholder="to"
                        value={priceMax}
                        onChange={handlePriceMax}
                        className={styles.rangeInput}
                        inputMode="decimal"
                    />
                </div>
            </div>

            <hr className={styles.divider} />

            <div className={styles.filterGroup}>
                <label className={styles.checkboxLabel}>
                    <input
                        type="checkbox"
                        checked={hasDiscount}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onHasDiscountChange(e.target.checked)}
                    />
                    Only with discount
                </label>
            </div>

            <hr className={styles.divider} />

            <div className={styles.filterGroup}>
                <h3 className={styles.groupTitle}>Rating (★)</h3>
                <div className={styles.rangeGroup}>
                    <input
                        type="text"
                        placeholder="from"
                        value={ratingMin}
                        onChange={handleRatingMin}
                        className={styles.rangeInput}
                        inputMode="decimal"
                    />
                    <span className={styles.rangeSeparator}>—</span>
                    <input
                        type="text"
                        placeholder="to"
                        value={ratingMax}
                        onChange={handleRatingMax}
                        className={styles.rangeInput}
                        inputMode="decimal"
                    />
                </div>
            </div>

            <hr className={styles.divider} />

            <div className={styles.filterGroup}>
                <h3 className={styles.groupTitle}>Sort by</h3>
                <div className={styles.radioGroup}>
                    <label className={styles.radioLabel}>
                        <input
                            type="radio"
                            name="sort"
                            value="price_asc"
                            checked={sortBy === 'price_asc'}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSortChange(e.target.value)}
                        />
                        Cheapest
                    </label>
                    <label className={styles.radioLabel}>
                        <input
                            type="radio"
                            name="sort"
                            value="price_desc"
                            checked={sortBy === 'price_desc'}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSortChange(e.target.value)}
                        />
                        Most expensive
                    </label>
                    <label className={styles.radioLabel}>
                        <input
                            type="radio"
                            name="sort"
                            value="rating"
                            checked={sortBy === 'rating'}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSortChange(e.target.value)}
                        />
                        By rating
                    </label>
                    <label className={styles.radioLabel}>
                        <input
                            type="radio"
                            name="sort"
                            value="newest"
                            checked={sortBy === 'newest'}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => onSortChange(e.target.value)}
                        />
                        Newest
                    </label>
                </div>
            </div>

            <div className={styles.buttonsGroup}>
                <button onClick={onResetFilters} className={styles.resetBtn}>Reset</button>
                <button onClick={onApplyFilters} className={styles.applyBtn}>Apply</button>
            </div>
        </aside>
    );
};

export default React.memo(CourseFilters);
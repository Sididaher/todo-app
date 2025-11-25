import { FilterType } from './types';

interface TodoFiltersProps {
    filter: FilterType;
    onFilterChange: (filter: FilterType) => void;
    activeCount: number;
    completedCount: number;
    onClearCompleted: () => void;
}

function TodoFilters({
    filter,
    onFilterChange,
    activeCount,
    completedCount,
    onClearCompleted
}: TodoFiltersProps) {
    return (
        <div className="todo-filters">
            <div className="filter-buttons">
                <button
                    className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                    onClick={() => onFilterChange('all')}
                >
                    الكل
                </button>
                <button
                    className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
                    onClick={() => onFilterChange('active')}
                >
                    نشطة
                </button>
                <button
                    className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
                    onClick={() => onFilterChange('completed')}
                >
                    مكتملة
                </button>
            </div>

            <div className="todo-stats">
                <span className="todo-count">
                    {activeCount} {activeCount === 1 ? 'مهمة' : 'مهام'} متبقية
                </span>

                {completedCount > 0 && (
                    <button
                        className="clear-completed-btn"
                        onClick={onClearCompleted}
                    >
                        مسح المكتملة
                    </button>
                )}
            </div>
        </div>
    );
}

export default TodoFilters;

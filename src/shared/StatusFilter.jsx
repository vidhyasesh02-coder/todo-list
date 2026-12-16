
import { useSearchParams } from 'react-router';

function StatusFilter() {
  const [searchParams, setSearchParams] = useSearchParams();

  const statusFilter = searchParams.get('status') || 'all';

  function handleStatusChange(event) {
    const newSearchParams = new URLSearchParams(searchParams);

    if (event.target.value === 'all') {
  newSearchParams.delete('status');
} else {
  newSearchParams.set('status', event.target.value);
}
    // Reset to the first page when the filter changes
    newSearchParams.set('page', '0');

    // Set the default limit if it does not exist
    if (!newSearchParams.has('limit')) {
      newSearchParams.set('limit', '99');
    }

    setSearchParams(newSearchParams);
  }

  return (
    <div>
      <label htmlFor="status-filter">Filter by status: </label>

      <select
        id="status-filter"
        value={statusFilter}
        onChange={handleStatusChange}
      >
        <option value="all">All Todos</option>
        <option value="active">Active Todos</option>
        <option value="completed">Completed Todos</option>
      </select>
    </div>
  );
}

export default StatusFilter;

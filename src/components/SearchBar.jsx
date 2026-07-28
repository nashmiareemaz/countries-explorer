function SearchBar({ onSearch }) {
  return (
    <input
      type="text"
      placeholder="Search countries..."
      onChange={(e) => onSearch(e.target.value)}
    />
  );
}

export default SearchBar;
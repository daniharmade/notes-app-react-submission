export default function SearchBar({ keyword, setKeyword }) {
    return (
        <input
            type="text"
            placeholder="Cari catatan..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
        />
    );
}

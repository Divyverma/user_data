import "./SearchBar.css"

export default function SearchBar({
    value,
    onChange,
    placeholder = "Search...",
    ariaLabel = "Search"
}){
    return (
        <div className="searchbar" >
            <input 
                className="searchbar-input"
                type="search"
                value={value}
                onChange={(e)=> onChange(e.target.value)}
                placeholder={placeholder}
                aria-label={ariaLabel}
                />
        </div>
    )
}
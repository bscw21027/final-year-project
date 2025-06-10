import { useState, useEffect, useRef } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SearchIcon, Shirt, Footprints, Monitor, Dumbbell, WandSparkles, Sofa, List } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function Searchbar() {
  const router = useRouter()
  const [category, setCategory] = useState('all')
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSuggestionsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Debounce fetch suggestions
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim()) {
        fetchSuggestions(searchQuery)
      } else {
        setSuggestions([])
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [searchQuery])

  const fetchSuggestions = async (query: string) => {
    try {
      const response = await fetch(`/api/search/autocomplete?q=${encodeURIComponent(query)}`)
      if (!response.ok) throw new Error('Failed to fetch suggestions')
      const data = await response.json()
      setSuggestions(data.suggestions || [])
      setIsSuggestionsOpen(true)
    } catch (error) {
      console.error('Error fetching suggestions:', error)
      setSuggestions([])
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion)
    setSuggestions([])
    setIsSuggestionsOpen(false)
    // Redirect to search results page
    router.push(`/search?query=${encodeURIComponent(suggestion)}&category=${category}`)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSuggestionsOpen(false)
    router.push(`/search?query=${encodeURIComponent(searchQuery)}&category=${category}`)
  }

  return (
    <div className="w-full max-w-full mx-auto p-4" ref={searchRef}>
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row">
        <div className="flex w-full">
          {/* Category Dropdown */}
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="max-w-44 rounded-l-md rounded-r-none border-r-0 bg-[#EEEEEE]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                <List className="inline-block mr-2" /> All Categories
              </SelectItem>
              <SelectItem value="clothing">
                <Shirt className="inline-block mr-2" /> Clothes
              </SelectItem>
              <SelectItem value="shoes">
                <Footprints className="inline-block mr-2" /> Shoes
              </SelectItem>
              <SelectItem value="electronics">
                <Monitor className="inline-block mr-2" /> Electronics
              </SelectItem>
              <SelectItem value="sports">
                <Dumbbell className="inline-block mr-2" /> Sports
              </SelectItem>
              <SelectItem value="beauty">
                <WandSparkles className="inline-block mr-2" /> Beauty
              </SelectItem>
              <SelectItem value="furniture">
                <Sofa className="inline-block mr-2" /> Furniture
              </SelectItem>
            </SelectContent>
          </Select>

          {/* Search Input with Autocomplete */}
          <div className="relative w-full">
            <Input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSuggestionsOpen(true)}
              className="flex-grow rounded-none border-x-0"
            />
            
            {/* Suggestions Dropdown */}
            {isSuggestionsOpen && suggestions.length > 0 && (
              <ul className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-y-auto">
                {suggestions.map((suggestion, index) => (
                  <li
                    key={index}
                    className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                    onClick={() => handleSuggestionClick(suggestion)}
                  >
                    {suggestion}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Button type="submit" className="rounded-l-none">
            <SearchIcon className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Search</span>
          </Button>
        </div>
      </form>
    </div>
  )
}
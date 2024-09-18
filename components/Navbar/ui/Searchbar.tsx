import { useState } from 'react'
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

export default function Searchbar() {
  const [category, setCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    console.log(`Searching for "${searchQuery}" in category: ${category}`)
    // Implement your search logic here
  }

  return (
    <div className="w-full max-w-full mx-auto p-4">
      <form onSubmit={handleSearch} className="flex flex-col sm:flex-row">
        <div className="flex w-full">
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
          <Input
            type="search"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-grow rounded-none border-x-0"
          />
          <Button type="submit" className="rounded-l-none">
            <SearchIcon className="h-4 w-4 sm:mr-2" />
            <span className="hidden sm:inline">Search</span>
          </Button>
        </div>
      </form>
    </div>
  )
}
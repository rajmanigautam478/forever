import React from 'react'
import SearchBar from '../components/SearchBar'
import ProductGrid from '../components/ProductGrid'
import Filters from '../components/Filters'

const Collection = () => {
  return (
    <>
    <section className="max-w-7xl mx-auto px-4">
      <SearchBar />

      <div className="grid grid-cols-[1fr_4fr] gap-10 mt-6">
        <Filters />
        <ProductGrid />
      </div>
    </section>
    </>
  )
}

export default Collection
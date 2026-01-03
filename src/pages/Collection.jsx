import React from 'react'
import ProductGrid from '../components/ProductGrid'
import Filters from '../components/Filters'

const Collection = () => {
  return (
    <>
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 md:py-20">
       <div className="flex flex-col md:flex-row gap-8 mt-8">
        <div className="w-full md:w-1/4"> {/* Filters take full width on small, 1/4 on medium+ */}
          <Filters />
        </div>
        <div className="w-full md:w-3/4"> {/* ProductGrid takes full width on small, 3/4 on medium+ */}
          <ProductGrid />
        </div>
      </div>
    </section>
    </>
  )
}

export default Collection
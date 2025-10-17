import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from '../redux/productSlice'
import ProductCard from '../components/ProductCard'
import Banner from '../components/Banner'

export default function Home() {
  const dispatch = useDispatch()
  const { items, status } = useSelector((s) => s.products)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  return (
    <div>
      <Banner />

      <section>
        <h2 className="text-xl font-semibold mb-4">Arzon narxlar</h2>

        {status === 'loading' && (
          <div className="text-center py-10 text-gray-500">
            Mahsulotlar yuklanmoqda...
          </div>
        )}

        {status === 'failed' && (
          <div className="text-center py-10 text-red-500">
            Xatolik yuz berdi. Iltimos, keyinroq urinib ko‘ring.
          </div>
        )}

        {status === 'succeeded' && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

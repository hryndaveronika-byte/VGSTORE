import { useState } from 'react'
import { useCart } from '../hooks/useCart'
import styles from './ProductPage.module.css'

const product = {
  image: '/images/ordinary.jpg.jpg',
  brand: 'THE ORDINARY',
  title: 'Niacinamide 10% + Zinc 1%',
  description:
    'A lightweight serum designed to improve the appearance of skin texture and visible blemishes.',
  price: 9.9,
}

function ProductPage() {
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

  const handleAddToBag = () => {
    for (let i = 0; i < quantity; i += 1) addToCart(product)
  }

  return (
    <main className={styles.page}>
      <div className={styles.imageSide}>
        <div className={styles.mainImage}>
          <img src={product.image} alt="Niacinamide Serum" />
        </div>
      </div>

      <div className={styles.info}>
        <p className={styles.brand}>{product.brand}</p>
        <h1>{product.title}</h1>
        <p className={styles.rating}>
          ★★★★★ &nbsp; (124 reviews) &nbsp; • In stock
        </p>
        <p className={styles.description}>{product.description}</p>
        <div className={styles.price}>${product.price.toFixed(2)}</div>

        <div className={styles.actions}>
          <div className={styles.quantity}>
            <button
              type="button"
              aria-label="Зменшити кількість"
              disabled={quantity === 1}
              onClick={() => setQuantity((n) => Math.max(1, n - 1))}
            >
              -
            </button>
            <span aria-label="Кількість товару">{quantity}</span>
            <button
              type="button"
              aria-label="Збільшити кількість"
              onClick={() => setQuantity((n) => n + 1)}
            >
              +
            </button>
          </div>
          <button
            type="button"
            className={styles.addButton}
            onClick={handleAddToBag}
          >
            ADD TO BAG →
          </button>
        </div>

        <div className={styles.extra}>♡ Add to wishlist</div>
        <hr />
        <div className={styles.services}>
          <p>Free shipping on orders over $50</p>
          <p>Secure checkout</p>
          <p>Easy returns</p>
        </div>
      </div>
    </main>
  )
}

export default ProductPage

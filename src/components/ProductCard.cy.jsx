import ProductCard from './ProductCard'
import CartPage from '../pages/CartPage'

const props = {
  image: '/images/ordinary.jpg.jpg',
  brand: 'THE ORDINARY',
  title: 'Test Niacinamide Serum',
  price: '$9.90',
  description: 'Test serum description',
}

describe('ProductCard', () => {
  it('shows product details passed via props', () => {
    cy.mount(<ProductCard {...props} />)
    cy.contains('h3', props.title).should('be.visible')
    cy.contains(props.brand).should('be.visible')
    cy.contains(props.price).should('be.visible')
    cy.get(`img[alt="${props.title}"]`).should('have.attr', 'src', props.image)
    cy.contains(props.description).should('be.visible')
  })

  it('adds the chosen product to the cart', () => {
    cy.mount(
      <>
        <ProductCard {...props} />
        <CartPage />
      </>,
    )
    cy.contains('3 items in your bag').should('exist')
    cy.contains('button', 'ADD TO CART').click()
    cy.contains('4 items in your bag').should('exist')
    cy.get('h3')
      .filter((_, el) => el.textContent.trim() === props.title)
      .should('have.length', 2)
    cy.contains('$74.80').should('exist')
  })
})

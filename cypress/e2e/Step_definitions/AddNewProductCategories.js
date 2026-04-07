import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps'
import AddNewProductCategoriesElements from '../Page_Objects/AddNewproductCategoriesObjects';

beforeEach(()=> {
    cy.intercept('POST', 'https://stocky-backend-dev.uksouth.cloudapp.azure.com/api/v1/ProductCategory').as('AddnewProductCategory')
})

Given(`I navigate to Add new Products Categories`, () => {
    cy.get(AddNewProductCategoriesElements.Btn_ProductCategories_dashboard).should('be.visible').click()
    cy.wait(1000)
    
    
});

Then(`I should be able to add a new Products Categories`, () => {

const categoryTitle = `Parfum_${Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 5)}`
const categoryDescription = `Description_${Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 200)}`

    // [Then] Describes the expected outcome or result of the scenario.
cy.wait(3000)
cy.get(AddNewProductCategoriesElements.Btn_Create_ProductCategories).should('be.visible').click()
cy.get(AddNewProductCategoriesElements.Bloc_Create_Product_Category).should('be.visible')
cy.get(AddNewProductCategoriesElements.Input_Category_Title).type(categoryTitle)
cy.get(AddNewProductCategoriesElements.Input_Category_Description).type(categoryDescription)
cy.get(AddNewProductCategoriesElements.Btn_Create).should('be.visible').click()


cy.wait('@AddProductCategory').then((interception)=>{

    expect(interception.response.statusCode).to.eq(201)
    expect(interception.response.body).to.have.property('title').and.to.eq(PCategory)
    expect(interception.response.body).to.have.property('description').and.to.eq(description)

})

});

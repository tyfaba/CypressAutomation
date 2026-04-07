
import  {Given, When, Then} from 'cypress-cucumber-preprocessor/steps'
import FournisseursElements from '../Page_Objects/AddnewFournisseursObjects';

Given(`I navigate to Add new Fournisseurs page`, () => {
    // [Given] Sets up the initial state of the system.
    cy.get(FournisseursElements.FournisseursDashboardBTN).should('be.visible').click()
    
});

Then(`I should be able to add a new Fournisseurs with valid details`, () => {
    // [Then] Describes the expected outcome or result of the scenario.

    const fournisseurDescription = [ 
        "Vente de  materiels informatiques",
        "Vente de bureaux",
        "Vente de foutniture",
        "vente de meubles",
        "vente d'imprimantes" ];

    const nomrue = [ 
        "rue de paris",
        "rue de la gare",
        "rue du marche",
        "rue touba",
        "rue de la mer" ];
    const numbatiment=[ 
        "A",
        "B",
        "C",
        "D",
         ];
    const nomregion = [ 
        "Ile de france",
        "bretagne",
        "corse",
        "normandie",
        "pays de la loire" ];

    const nomcountry = [ 
        "France",
        "Maroc",
        "Senegal",
        "Belgique",
        "Finlande" ];
        

   const prenom = `Prenom_auto_${Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 7)}`
   const nom = `Nom_auto_${Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 7)}`
   const email = `email_auto_${Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 7)}@test.com`
   const username = `user_auto_${Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 7)}`
   const countrycode = `216`
   const phonenumber = Math.floor(10000000 + Math.random() * 90000000)
   const siret =    Math.floor(Math.random()*90000000000000)
   const tva = "FR" +(Math.random().toString(36).substring(2,4).toUpperCase()) + (Math.floor(Math.random()*900000000)+100000000)
   const fourniDescription = fournisseurDescription[Math.floor(Math.random() * fournisseurDescription.length)];
   const rue = nomrue[Math.floor(Math.random()*nomrue.length)]
   const batiment =numbatiment[Math.floor(Math.random()*numbatiment.length)]
   const region = nomregion[Math.floor(Math.random()*nomregion.length)]
   const zipcode = Math.floor(Math.random()*90000)+10000
   const country = nomcountry[Math.floor(Math.random()*nomcountry.length)]


 // [Then] Describes the expected outcome or result of the scenario.
 cy.wait(3000)
 cy.get(FournisseursElements.Create_founisseurs_BTN).should('be.visible').click();
 cy.get(FournisseursElements.Create_fournisseurs_form,{timeout:5000}).should('be.visible')
 cy.get(FournisseursElements.prenom_input).type(prenom)
 cy.get(FournisseursElements.nom_input).type(nom)
 cy.get(FournisseursElements.email_input).type(email)
 cy.get(FournisseursElements.username_input).type(username)
 cy.get(FournisseursElements.call_number_input).type(phonenumber)
 cy.get(FournisseursElements.country_code_input).type(countrycode)
 cy.get(FournisseursElements.siret_number_input).type(siret)
 cy.get(FournisseursElements.tva_number_input).type(tva)
 cy.get(FournisseursElements.fournisseur_description_input).type(fourniDescription)
 cy.get(FournisseursElements.rue_input).type(rue)
 cy.get(FournisseursElements.batiment_input).type(batiment)
 cy.get(FournisseursElements.country_code_input).type(zipcode)
 cy.get(FournisseursElements.region_input).type(region)
 cy.get(FournisseursElements.country_code_input).type(country)

 cy.get(FournisseursElements.submit_btn_fournisseur).should('be.visible').click()


 cy.get(FournisseursElements.New_fournisseur_profile).should('be.visible').should('contain', prenom)
 cy.get(FournisseursElements.New_fournisseur_profile).should('be.visible').should('contain', nom)
 cy.get(FournisseursElements.New_fournisseur_profile).should('be.visible').should('contain', email)
 cy.get(FournisseursElements.New_fournisseur_profile).should('be.visible').should('contain', siret)
 cy.get(FournisseursElements.New_fournisseur_profile).should('be.visible').should('contain', tva)

});

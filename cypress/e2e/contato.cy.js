describe('Funcionalidade: Contato', () => {

  beforeEach(() => {
      cy.visit('index.html')
  });

  it('Deve preencher formulario decontato com sucesso', () => {
    cy.visit('http://localhost:3000/index.html')
    cy.get('[name="name"]').type('Derick Filipe')
    cy.get('[name="email"]').type('derick@teste.com')
    cy.get('[name="subject"]').select('Parcerias')
    cy.get('[name="message"]').type('mensagem de teste')
    cy.get('#btn-submit').click()
    //Resultado  esperado
    cy.contains('Contato enviado com sucesso!').should('exist')
  });

  it('deve validar mensagem de erro ao enviar sem preencher o nome', () => {
    //cy.get('[name="name"]').type('Derick Filipe')
    cy.get('[name="email"]').type('derick@teste.com')
    cy.get('[name="subject"]').select('Parcerias')
    cy.get('[name="message"]').type('mensagem de teste')
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, preencha o campo Nome.')
  });

  it('deve validar mensagem de erro ao enviar sem preencher o email', () => {
    cy.get('[name="name"]').type('Derick Filipe')
    //cy.get('[name="email"]').type('derick@teste.com')
    cy.get('[name="subject"]').select('Parcerias')
    cy.get('[name="message"]').type('mensagem de teste')
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, preencha o campo E-mail.')
  });

  it('deve validar mensagem de erro ao enviar sem selecionar o assunto', () => {
    cy.get('[name="name"]').type('Derick Filipe')
    cy.get('[name="email"]').type('derick@teste.com')
    //cy.get('[name="subject"]').select('Parcerias')
    cy.get('[name="message"]').type('mensagem de teste')
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, selecione o Assunto.')
  });

  it('deve validar mensagem de erro ao enviar sem preencher a mensagem', () => {
    cy.get('[name="name"]').type('Derick Filipe')
    cy.get('[name="email"]').type('derick@teste.com')
    cy.get('[name="subject"]').select('Parcerias')
    //cy.get('[name="message"]').type('mensagem de teste')
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, escreva sua Mensagem.')
  });
});
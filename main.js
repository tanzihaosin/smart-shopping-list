'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const products = []

  const productsForm = document.querySelector('#shopping-list-form');
  const productInputName = document.querySelector('#shopping-list-form-name');
  const productInputCount = document.querySelector('#shopping-list-form-count');
  const productInputPrice = document.querySelector('#shopping-list-form-price');

  productsForm.addEventListener('submit', (event) => {
    event.preventDefault();
  })

})
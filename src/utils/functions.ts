const fullName = (first, last, title) => {
  return `${title} ${first} ${last}`;
};

const fullAddress = (postcode, state) => {
  return `${postcode} ${state}`;
};

export { fullName, fullAddress };

export const cleanName = (
  name: string | undefined,
  mewsSecondLastName: string | null = null,
): string => {
  if (!name) return '';

  // Normalizar y limpiar el nombre
  let cleanedName = name
    .replace(/\n/g, '')
    .normalize('NFKD')
    .replace(/[^\w\s]/gi, '');

  const nameParts = cleanedName.split(/\s+/);

  if (nameParts.length >= 2) {
    const lastName = nameParts[nameParts.length - 1].toLowerCase();
    const secondLastName = nameParts[nameParts.length - 2].toLowerCase();

    if (secondLastName === lastName) {
      cleanedName = nameParts.slice(0, -1).join(' ');
    }
  }

  if (mewsSecondLastName) {
    const cleanedSecondLastName = mewsSecondLastName
      .replace(/\n/g, '')
      .normalize('NFKD')
      .replace(/[^\w\s]/gi, '');

    if (
      !cleanedName
        .toLowerCase()
        .includes(cleanedSecondLastName.toLowerCase().trim())
    ) {
      cleanedName += ' ' + cleanedSecondLastName;
    }
  }

  return cleanedName.trim();
};

export const generateEmail = (ownerCustomer: {
  FirstName?: string;
  LastName?: string;
  Number?: string;
}): string => {
  const firstName = ownerCustomer.FirstName || '';
  const lastName = ownerCustomer.LastName || '';
  const number = ownerCustomer.Number || '';

  const cleanedFirstName = cleanName(firstName).replace(/\s+/g, '');
  const cleanedLastName = cleanName(lastName).replace(/\s+/g, '');

  let emailBase;
  if (cleanedFirstName && cleanedLastName) {
    emailBase = `${cleanedFirstName}.${cleanedLastName}`;
  } else if (cleanedFirstName) {
    emailBase = cleanedFirstName;
  } else if (cleanedLastName) {
    emailBase = cleanedLastName;
  } else {
    emailBase = `user${number}`;
  }

  return `${emailBase}@client.keibell.com`.toLowerCase();
};

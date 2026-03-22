export const replaceText = (message: string, placeholders: string | string[]) => {
  // Convert placeholders to an array if it's a single value
  if (!Array.isArray(placeholders)) {
    placeholders = [placeholders];
  }

  // Replace each placeholder in the message
  placeholders.forEach((placeholder, index) => {
    const regex = new RegExp(`\\$<${index}>`, 'g');
    message = message.replace(regex, placeholder);
  });

  return message;
};

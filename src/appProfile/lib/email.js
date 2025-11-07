import {handleFetch} from '../../common/util/fetch.js';

export const publishEmail = async (to, ccEmail, bccEmail, subject, content, companyTab, recipientId, attachments) => {
  const type = companyTab ? 'COMPANY' : 'PEOPLE';
  return handleFetch({
    url: '/api/extension/email/send',
    method: 'POST',
    body: {to, ccEmail, bccEmail, subject, content, type, recipientId, attachments},
  });
};

export const createAIEmail = async (item, isCompanyTab) => {
  const appendUrl = isCompanyTab ? 'company' : 'person';
  return handleFetch({url: `/api/extension/email/icebreaker/${appendUrl}`, method: 'POST', body: {item}});
};

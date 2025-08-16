import { environment } from '../environments/environment'; 

export const ApiEndpoints = {
  GETPURCHASE: `${environment.apiUrl}/purchase_order/`,
  ADDPURCHASE: `${environment.apiUrl}/upload_po/`
  
};

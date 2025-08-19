export interface Image {
  id: number;
  uuid: string;
  created_at: string ; // ISO date string or null
  user_uuid?: string;
  img_url: string;
  prompt?: string ;
  status?: string ;
}
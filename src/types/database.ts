/**
 * Tipos generados por Supabase.
 * Comando para regenerar:
 *   supabase gen types typescript --local > src/types/database.ts
 */

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string | null;
          nombre: string | null;
          plan: "free" | "pro";
          pro_activated_at: string | null;
          store_receipt_token: string | null;
          mfa_enabled: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email?: string | null;
          nombre?: string | null;
          plan?: "free" | "pro";
          pro_activated_at?: string | null;
          store_receipt_token?: string | null;
          mfa_enabled?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string | null;
          nombre?: string | null;
          plan?: "free" | "pro";
          pro_activated_at?: string | null;
          store_receipt_token?: string | null;
          mfa_enabled?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      garment_brands: {
        Row: {
          id: string;
          nombre: string;
          pais_origen: string | null;
          categoria: "denim" | "jacket" | "denim_shirt" | "otro";
          activa: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          nombre: string;
          pais_origen?: string | null;
          categoria: "denim" | "jacket" | "denim_shirt" | "otro";
          activa?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          nombre?: string;
          pais_origen?: string | null;
          categoria?: "denim" | "jacket" | "denim_shirt" | "otro";
          activa?: boolean;
          created_at?: string;
        };
      };
      garments: {
        Row: {
          id: string;
          user_id: string;
          tipo: "pantalon" | "jacket" | "denim_shirt" | "otro";
          subtipo_jacket: "denim" | "cuero" | "canvas" | "otro" | null;
          marca: string | null;
          marca_otra: string | null;
          modelo: string | null;
          color: string | null;
          fecha_inicio: string;
          tipo_mezclilla: "RAW" | "No RAW" | null;
          gramaje_valor: number | null;
          gramaje_unidad: "g" | "oz" | null;
          selvedge: boolean;
          bragueta: "buttonfly" | "zipper" | null;
          pre_lavado: boolean;
          talla_cintura: string | null;
          talla_largo: string | null;
          estado: "activo" | "en_pausa" | "archivado";
          foto_portada_url: string | null;
          archivado_en: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          tipo: "pantalon" | "jacket" | "denim_shirt" | "otro";
          subtipo_jacket?: "denim" | "cuero" | "canvas" | "otro" | null;
          marca?: string | null;
          marca_otra?: string | null;
          modelo?: string | null;
          color?: string | null;
          fecha_inicio: string;
          tipo_mezclilla?: "RAW" | "No RAW" | null;
          gramaje_valor?: number | null;
          gramaje_unidad?: "g" | "oz" | null;
          selvedge?: boolean;
          bragueta?: "buttonfly" | "zipper" | null;
          pre_lavado?: boolean;
          talla_cintura?: string | null;
          talla_largo?: string | null;
          estado?: "activo" | "en_pausa" | "archivado";
          foto_portada_url?: string | null;
          archivado_en?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          tipo?: "pantalon" | "jacket" | "denim_shirt" | "otro";
          subtipo_jacket?: "denim" | "cuero" | "canvas" | "otro" | null;
          marca?: string | null;
          marca_otra?: string | null;
          modelo?: string | null;
          color?: string | null;
          fecha_inicio?: string;
          tipo_mezclilla?: "RAW" | "No RAW" | null;
          gramaje_valor?: number | null;
          gramaje_unidad?: "g" | "oz" | null;
          selvedge?: boolean;
          bragueta?: "buttonfly" | "zipper" | null;
          pre_lavado?: boolean;
          talla_cintura?: string | null;
          talla_largo?: string | null;
          estado?: "activo" | "en_pausa" | "archivado";
          foto_portada_url?: string | null;
          archivado_en?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      wear_events: {
        Row: {
          id: string;
          garment_id: string;
          fecha: string;
          duracion_min: number;
          actividades: any[];
          almacenamiento_modo: "guindado" | "doblado" | "enrollado" | null;
          ventilador: boolean;
          ventilador_horas_dia: number;
          fotos: any[];
          created_at: string;
        };
        Insert: {
          id?: string;
          garment_id: string;
          fecha: string;
          duracion_min: number;
          actividades?: any[];
          almacenamiento_modo?: "guindado" | "doblado" | "enrollado" | null;
          ventilador?: boolean;
          ventilador_horas_dia?: number;
          fotos?: any[];
          created_at?: string;
        };
        Update: {
          id?: string;
          garment_id?: string;
          fecha?: string;
          duracion_min?: number;
          actividades?: any[];
          almacenamiento_modo?: "guindado" | "doblado" | "enrollado" | null;
          ventilador?: boolean;
          ventilador_horas_dia?: number;
          fotos?: any[];
          created_at?: string;
        };
      };
      care_events: {
        Row: {
          id: string;
          garment_id: string;
          fecha: string;
          metodo:
            | "lavadora"
            | "tina"
            | "soaking"
            | "trapo_humedo"
            | "trapo_seco"
            | "cepillado"
            | "reparacion"
            | "modificacion";
          centrifugado: boolean;
          vinagre: boolean;
          aditivo: string | null;
          tipo_intervencion?: string | null;
          taller?: string | null;
          costo?: number | null;
          observaciones: string | null;
          dias_acumulados: number;
          fotos: any[];
          created_at: string;
        };
        Insert: {
          id?: string;
          garment_id: string;
          fecha: string;
          metodo:
            | "lavadora"
            | "tina"
            | "soaking"
            | "trapo_humedo"
            | "trapo_seco"
            | "cepillado"
            | "reparacion"
            | "modificacion";
          centrifugado?: boolean;
          vinagre?: boolean;
          aditivo?: string | null;
          tipo_intervencion?: string | null;
          taller?: string | null;
          costo?: number | null;
          observaciones?: string | null;
          dias_acumulados?: number;
          fotos?: any[];
          created_at?: string;
        };
        Update: {
          id?: string;
          garment_id?: string;
          fecha?: string;
          metodo?:
            | "lavadora"
            | "tina"
            | "soaking"
            | "trapo_humedo"
            | "trapo_seco"
            | "cepillado"
            | "reparacion"
            | "modificacion";
          centrifugado?: boolean;
          vinagre?: boolean;
          aditivo?: string | null;
          tipo_intervencion?: string | null;
          taller?: string | null;
          costo?: number | null;
          observaciones?: string | null;
          dias_acumulados?: number;
          fotos?: any[];
          created_at?: string;
        };
      };
      storage_lapses: {
        Row: {
          id: string;
          garment_id: string;
          modo: "guindado" | "doblado" | "enrollado";
          fecha_desde: string;
          fecha_hasta: string | null;
          dias: number;
          ventilador_min_dia: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          garment_id: string;
          modo: "guindado" | "doblado" | "enrollado";
          fecha_desde: string;
          fecha_hasta?: string | null;
          dias?: number;
          ventilador_min_dia?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          garment_id?: string;
          modo?: "guindado" | "doblado" | "enrollado";
          fecha_desde?: string;
          fecha_hasta?: string | null;
          dias?: number;
          ventilador_min_dia?: number;
          created_at?: string;
        };
      };
      market_listings: {
        Row: {
          id: string;
          seller_user_id: string;
          garment_id: string | null;
          tipo: "pantalon" | "jacket" | "denim_shirt" | "botas" | "otro";
          marca: string | null;
          modelo: string | null;
          talla: string | null;
          estado_prenda: "nuevo" | "usado_poco" | "usado" | "muy_usado" | "restaurado";
          precio: number | null;
          moneda: string;
          condicion: string | null;
          fotos: any[];
          ubicacion: string | null;
          envio: boolean;
          estado: "activo" | "vendido" | "archivado" | "pausado";
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          seller_user_id: string;
          garment_id?: string | null;
          tipo: "pantalon" | "jacket" | "denim_shirt" | "botas" | "otro";
          marca?: string | null;
          modelo?: string | null;
          talla?: string | null;
          estado_prenda?: "nuevo" | "usado_poco" | "usado" | "muy_usado" | "restaurado";
          precio?: number | null;
          moneda?: string;
          condicion?: string | null;
          fotos?: any[];
          ubicacion?: string | null;
          envio?: boolean;
          estado?: "activo" | "vendido" | "archivado" | "pausado";
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          seller_user_id?: string;
          garment_id?: string | null;
          tipo?: "pantalon" | "jacket" | "denim_shirt" | "botas" | "otro";
          marca?: string | null;
          modelo?: string | null;
          talla?: string | null;
          estado_prenda?: "nuevo" | "usado_poco" | "usado" | "muy_usado" | "restaurado";
          precio?: number | null;
          moneda?: string;
          condicion?: string | null;
          fotos?: any[];
          ubicacion?: string | null;
          envio?: boolean;
          estado?: "activo" | "vendido" | "archivado" | "pausado";
          created_at?: string;
          updated_at?: string;
        };
      };
      market_interactions: {
        Row: {
          id: string;
          listing_id: string;
          user_id: string;
          tipo: "like" | "comment" | "follow";
          contenido: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          listing_id: string;
          user_id: string;
          tipo: "like" | "comment" | "follow";
          contenido?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          listing_id?: string;
          user_id?: string;
          tipo?: "like" | "comment" | "follow";
          contenido?: string | null;
          created_at?: string;
        };
      };
      user_follows: {
        Row: {
          follower_id: string;
          following_id: string;
          created_at: string;
        };
        Insert: {
          follower_id: string;
          following_id: string;
          created_at?: string;
        };
        Update: {
          follower_id?: string;
          following_id?: string;
          created_at?: string;
        };
      };
      audit_log: {
        Row: {
          id: string;
          user_id: string | null;
          accion: string;
          entidad: string | null;
          entidad_id: string | null;
          metadata: any;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          accion: string;
          entidad?: string | null;
          entidad_id?: string | null;
          metadata?: any;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          accion?: string;
          entidad?: string | null;
          entidad_id?: string | null;
          metadata?: any;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
};

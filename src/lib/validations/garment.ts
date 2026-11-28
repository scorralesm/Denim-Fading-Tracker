import { z } from "zod";

export const garmentSchema = z.object({
  tipo: z.enum(["pantalon", "jacket", "denim_shirt", "otro"]),
  subtipo_jacket: z.enum(["denim", "cuero", "canvas", "otro"]).optional().nullable(),
  marca: z.string().min(1, "La marca es requerida"),
  marca_otra: z.string().optional().nullable(),
  modelo: z.string().optional().nullable(),
  color: z.string().optional().nullable(),
  fecha_inicio: z.string().min(1, "La fecha de inicio es requerida"),
  tipo_mezclilla: z.enum(["RAW", "No RAW"]).optional().nullable(),
  gramaje_valor: z.number().positive().optional().nullable(),
  gramaje_unidad: z.enum(["g", "oz"]).default("g"),
  selvedge: z.boolean().default(false),
  bragueta: z.enum(["buttonfly", "zipper"]).optional().nullable(),
  pre_lavado: z.boolean().default(false),
  talla_cintura: z.string().optional().nullable(),
  talla_largo: z.string().optional().nullable(),
  estado: z.enum(["activo", "en_pausa", "archivado"]).default("activo"),
});

export type GarmentInput = z.infer<typeof garmentSchema>;

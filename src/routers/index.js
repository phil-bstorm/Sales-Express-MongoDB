import { Router } from "express";
import { salesController } from "../controller/sales.controller.js";

export const router = Router();

// Insérer une vente
router.post("/sales", salesController.create);
// Récupérer toutes les ventes
router.get("/sales", salesController.getAll);

// calculer les revenu total (chiffre d'affaire)
// calculer le revenu PAR client
// ventes par mois

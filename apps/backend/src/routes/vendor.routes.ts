import express from 'express'
import { 
  countVendors,
  listVendors,
  createVendor,
  getVendor,
  updateVendor,
  deleteVendor
} from '../controllers/vendor.controller'

const router = express.Router()

router.get('/count', countVendors)

router.get('/', listVendors)
router.post('/', createVendor)

router.get('/:id', getVendor)
router.put('/:id', updateVendor)
router.delete('/:id', deleteVendor)

export default router

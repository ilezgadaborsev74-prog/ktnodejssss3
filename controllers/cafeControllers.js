import Cafe from "../models/Cafe.js";
class CafeController {
  async createCafe(req, res) {
    try {
      const {name, address, image, menu, userId} = req.body;
      let cover = req.body.cover;
      if (req.files && req.files.cover){
        cover = await fileService.saveFile(req.file.cover)
      }
      const newCafe = await Cafe.create({
        name, address, image, menu, userId
      } )

      res.status(200).json(newCafe)
    } catch (err) {
        res.status(500).json("Ошибка при добавлении кофейни: " + err)
    }
  };

  async getCafeById(req, res) {
    try {
      const { id } = req.params;
  
      const cafe = await Cafe.findById(id);
  
      if (!cafe) {
        return res.status(404).send("Кофейня не найдена");
      }
  
      res.status(200).json(cafe);
    } catch (err) {
      console.error("Ошибка при получении кофейни:", err);
      res.status(500).send("Ошибка при получении кофейни");
    }
  };
    
  async updateCafe(req, res) {
    try {
      const { id } = req.params;
  
      const cafe = await Cafe.findByIdAndUpdate(id, req.body, { new: true });
  
      if (!cafe) {
        return res.status(404).send("Кофейня не найдена");
      }
  
      res.status(200).json(cafe);
    } catch (err) {
      console.error("Ошибка при изменении кофейни:", err);
      res.status(500).send("Ошибка при изменении кофейни");
    }
  };

  async getAll(req, res) {
    try {
      const cafes = await Cafe.find();

      res.status(200).json(cafes);
    } catch (err) {
      console.error("Ошибка при получении всех кофеен:", err);
      res.status(500).json({ message: "Ошибка при получении всех кофеен" });
    }
  };

  async deleteCafe(req, res) {
    try {
      const { id } = req.params;

      const cafe = await Cafe.findByIdAndDelete(id);

      if (!cafe) {
        return res.status(404).json({ message: "Кофейня не найдена" });
      }

      res.status(200).json(cafe);
    } catch (err) {
      console.error("Ошибка при удалении кофейни:", err);
      res.status(500).json({ message: "Ошибка при удалении кофейни" });
    }
  }
}



export default new CafeController();
 
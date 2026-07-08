
using api.Models;
using System.Text.Json;

namespace api.Services
{
    public class MedicineService
    {
        private readonly string _filePath = Path.Combine("Data", "medicines.json");

        public List<Medicine> GetAll()
        {
            try
            {
                var data = File.ReadAllText(_filePath);
                return JsonSerializer.Deserialize<List<Medicine>>(data) ?? new List<Medicine>();
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error reading medicines.json: {ex.Message}");
                return new List<Medicine>(); // return empty list if failure
            }
        }

        public Medicine Add(Medicine medicine)
        {
            try
            {
                var medicines = GetAll();
                medicines.Add(medicine);
                File.WriteAllText(_filePath, JsonSerializer.Serialize(medicines));
                return medicine;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error writing medicines.json: {ex.Message}");
                throw; // rethrow for controller to handle
            }
        }
    }
}

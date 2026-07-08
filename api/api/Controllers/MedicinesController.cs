
using api.Models;
using api.Services;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MedicinesController : ControllerBase
    {
        private readonly MedicineService _service;

        public MedicinesController(MedicineService service)
        {
            _service = service;
        }

        [HttpGet]
        public IActionResult Get()
        {
            try
            {
                var medicines = _service.GetAll();
                return Ok(medicines);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }

        [HttpPost]
        public IActionResult Post(Medicine medicine)
        {
            try
            {
                var added = _service.Add(medicine);
                return Ok(added);
            }
            catch (Exception ex)
            {
                return StatusCode(500, $"Could not add medicine: {ex.Message}");
            }
        }
    }
}

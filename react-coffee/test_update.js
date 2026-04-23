import axios from 'axios';
import FormData from 'form-data';

(async () => {
    try {
        const formData = new FormData();
        formData.append('_method', 'PUT');
        formData.append('name', 'Test FormData');
        formData.append('price', '15.5');
        formData.append('qty', '5');
        formData.append('category_id', '1');
        formData.append('is_active', '1');
        formData.append('description', '');

        const res = await axios.post('http://127.0.0.1:8000/api/products/1', formData, {
            headers: formData.getHeaders()
        });
        console.log(res.data);
    } catch (err) {
        console.error(err.response ? err.response.data : err.message);
    }
})();

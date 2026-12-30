import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router';
import { isValid, startOfDay } from 'date-fns';
import { addPhotoToCatalog } from '../actions'
import ROUTES from '../utils/routes';
import cities from '../utils/cities.json';
import { isUploadableImage } from '../utils/imageValidation';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';

// The date field accepts typed input, so it can hold partial or future dates.
const isAllowedDate = date => isValid(date) && startOfDay(date) <= new Date();

const Upload = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState(() => ({ photo: null, title: "", city: null, date: new Date() }));
  const [formIsValid, setFormIsValid] = useState(true);

  const onValueChange = (field, value) => {
    setForm(current => ({ ...current, [field]: value }));
    setFormIsValid(true);
  };

  const onImageLoad = event => {
    const photo = event.target.files[0];
    if (photo && photo.size > 5000000) {
      alert('Photo max size limit exceeded!')
    } else if (photo) {
      const reader = new FileReader();
      reader.onload = () => {
        if (!isUploadableImage(reader.result)) {
          alert('Only PNG and JPEG images are allowed!');
          return;
        }
        onValueChange('photo', reader.result);
      }
      reader.readAsDataURL(photo);
    }
  };

  const handleFormSubmit = e => {
    e.preventDefault();
    const { photo, city, date } = form;
    const title = form.title.trim();
    if (title && city && isAllowedDate(date) && photo) {
      const saved = dispatch(addPhotoToCatalog({ title, location: city.name, date, photo }));
      if (saved) {
        navigate(ROUTES.CATALOG);
      }
    } else {
      setFormIsValid(false);
    }
  };

  return (
    <div className="u-content">
      <Card>
        <CardContent>
          <Typography className='pca-label' variant="h5" component="h2"> New Photo </Typography>
          <Typography color="textSecondary"> Please fill all fields to create new one. </Typography>
        </CardContent>
      </Card>
      <div className="centered-container" style={{ marginTop: '60px' }}>
        <div className="photo-upload__btn btn-file">
          <input type="file" aria-label="Photo" accept="image/png, image/jpeg" onChange={onImageLoad} />
          {form.photo && <img height="auto" width="100%" src={form.photo} alt='' />}
          {!form.photo &&
            <React.Fragment>
              <h3>Upload Photo</h3>
              <h5>Photo size maximum limit 5 MB</h5>
            </React.Fragment>
          }
        </div>
      </div>
      <div className="centered-container" style={{ marginTop: '30px' }}>
        <div className="form-container">
          <form onSubmit={handleFormSubmit}>
            <div className="group">
              <TextField label="Title" variant="standard" value={form.title} fullWidth onChange={e => onValueChange('title', e.target.value)} />
            </div>
            <div className="group">
              <Autocomplete
                options={cities}
                getOptionLabel={option => option.name}
                getOptionKey={option => option.id}
                autoHighlight
                renderInput={params => (
                  <TextField {...params} label="Location" variant="standard" fullWidth />
                )}
                value={form.city}
                onChange={(e, city) => onValueChange('city', city)}
                onInputChange={(e, text, reason) => {
                  // A city typed out in full counts without picking it from the list
                  const typed = reason === 'input' && cities.find(city => city.name.toLowerCase() === text.toLowerCase());
                  if (typed) {
                    onValueChange('city', typed);
                  }
                }}
              />
            </div>
            <div className="group">
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DatePicker
                  label="Date"
                  disableFuture
                  format="dd - MM - yyyy"
                  value={form.date}
                  onChange={date => onValueChange('date', date)}
                  slotProps={{
                    field: { clearable: true },
                    textField: { variant: 'standard', fullWidth: true }
                  }}
                />
              </LocalizationProvider>
            </div>
            <div className="btn-wrapper">
              <button type="submit" value="submit" className="button2 btn-primary2">Save<div className="btn-secondary2"></div></button>
            </div>
            {!formIsValid &&
              <div className="error-msg-block">
                <span>All fields are required</span>
              </div>
            }
          </form>
        </div>
      </div>
    </div>
  );
};

export default Upload;

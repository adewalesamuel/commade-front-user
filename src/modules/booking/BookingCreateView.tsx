import { useCallback, useEffect, useState, useRef, type SubmitEvent } from 'react';
import type { ErrorObject } from '../../types';
import { Components } from '../../components';
import { useError } from '../../hooks/useError';
import { SlotService } from '../slot/SlotService';
import type SlotEntity from '../slot/SlotEntity';
import { BookingForm } from './BookingForm';
import { useBooking } from './useBooking';
import { Toaster } from '../../libs/toaster';

export function BookingCreateView() {
    const abortController = useRef(new AbortController());
    const errorHandler = useError();
    const _useBooking = useBooking();

    const [successMessage, setSuccessMessage] = useState<string|undefined>();
    const [slots, setSlots] = useState<SlotEntity[]>([]);
	
    const handleFormSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        _useBooking.setIsDisabled(true);
        errorHandler.setErrorMessages([]);
        setSuccessMessage(undefined);
        
        try {
            await _useBooking.createBooking(abortController.current.signal);
            _useBooking.emptyBooking();
            setSuccessMessage("Réservation effectuée avec success");
            Toaster.showSuccess("Réservation effectuée avec success");
        } catch (error) {
            errorHandler.setError(error as ErrorObject); 
            setSuccessMessage(undefined);
        } finally {
            _useBooking.setIsDisabled(false);
        }
    }

    const init = useCallback(async () => {
        _useBooking.setIsDisabled(true);

        try {
            const slotResponse = await SlotService.getAll(
                {page: ''}, 
                abortController.current.signal
            );
			const slotData = slotResponse.data as SlotEntity[];
			setSlots(slotData);

			
        } catch (error) {
            errorHandler.setError(error as ErrorObject); 
        } finally {
            _useBooking.setIsDisabled(false);
        }
    }, [])

    useEffect(() => {
        init();
        return () => {
            abortController.current.abort();
            abortController.current = new AbortController();
        }
    }, [init])

    return (
        <>
            <div className='row'>
                <div className='col-12'>
                    <div className='card'>
                        <div className='card-body'>
                            <h2 className="h3 mb-1">Réserver un créneau</h2>
                            <p className="text-muted mb-4">
                                Remplissez le formulaire, nous confirmons votre rendez-vous.
                            </p>
                            <Components.SuccessMessages>
                                {successMessage}
                            </Components.SuccessMessages>
                            <Components.ErrorMessages>
                                {errorHandler.errorMessages}
                            </Components.ErrorMessages>
                            <BookingForm useBooking={_useBooking} 
                            isDisabled={_useBooking.isDisabled}
                            handleFormSubmit={handleFormSubmit}
                            slots={slots} setSlots={setSlots}
			
                            />
                         </div>
                    </div>
                </div>
            </div>

        </>
    )
}

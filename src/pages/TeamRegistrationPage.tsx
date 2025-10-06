import type { FormEvent } from 'react';
import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { DataProtectionNotice } from '@/components/common/DataProtectionNotice';
import { PageMeta } from '@/components/common/PageMeta';
import { extractApiError } from '@/services/apiClient';
import { registerTeam } from '@/services/registrationService';

const registrationSchema = z.object({
  teamName: z.string().min(2, 'Indiquez le nom de votre equipe'),
  contactEmail: z.string().email('Adresse email non valide'),
  participants: z.enum(['3-5', '6-8', '9-12']),
  timeSlot: z.string().min(1, 'Choisissez un creneau'),
  consent: z.boolean().refine((value) => value, {
    message: 'Le consentement est obligatoire pour respecter le RGPD.',
  }),
});

type RegistrationFormState = {
  teamName: string;
  contactEmail: string;
  participants: '3-5' | '6-8' | '9-12';
  timeSlot: string;
  consent: boolean;
};

const initialState: RegistrationFormState = {
  teamName: '',
  contactEmail: '',
  participants: '3-5',
  timeSlot: '',
  consent: false,
};

type FormErrors = Partial<Record<keyof RegistrationFormState, string>>;

export const TeamRegistrationPage = () => {
  const [formState, setFormState] = useState<RegistrationFormState>(initialState);
  const [errors, setErrors] = useState<FormErrors>({});

  const mutation = useMutation({
    mutationFn: registerTeam,
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = registrationSchema.safeParse(formState);

    if (!parsed.success) {
      const fieldErrors: FormErrors = {};
      parsed.error.issues.forEach((issue) => {
        const fieldName = issue.path[0];
        if (typeof fieldName === 'string') {
          fieldErrors[fieldName as keyof RegistrationFormState] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});

    mutation.mutate(
      {
        teamName: parsed.data.teamName,
        contactEmail: parsed.data.contactEmail,
        participants: parsed.data.participants,
        timeSlot: parsed.data.timeSlot,
      },
      {
        onSuccess: () => {
          setFormState(initialState);
        },
      },
    );
  };

  const handleChange = <Field extends keyof RegistrationFormState>(
    field: Field,
    value: RegistrationFormState[Field],
  ) => {
    setFormState((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const submissionError = mutation.isError ? extractApiError(mutation.error).message : null;

  return (
    <div className="page">
      <PageMeta
        title="Inscription equipe - Escape Game Montpellier"
        description="Formulaire d'inscription minimal conforme RGPD pour les equipes de l'escape game."
      />
      <header className="page-header">
        <p className="page-header__eyebrow">Enseignants et equipes</p>
        <h1>Inscrivez votre equipe</h1>
        <p>
          Nous collectons uniquement les informations indispensables pour preparer la seance et communiquer avec
          l'enseignant referent.
        </p>
      </header>

      <form className="form" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Coordonnees</legend>
          <label htmlFor="teamName">
            Nom de l'equipe
            <input
              id="teamName"
              name="teamName"
              type="text"
              autoComplete="organization"
              value={formState.teamName}
              onChange={(event) => handleChange('teamName', event.target.value)}
              required
            />
            {errors.teamName && <span className="form__error">{errors.teamName}</span>}
          </label>

          <label htmlFor="contactEmail">
            Email de l'enseignant
            <input
              id="contactEmail"
              name="contactEmail"
              type="email"
              autoComplete="email"
              value={formState.contactEmail}
              onChange={(event) => handleChange('contactEmail', event.target.value)}
              required
            />
            {errors.contactEmail && <span className="form__error">{errors.contactEmail}</span>}
          </label>
        </fieldset>

        <fieldset>
          <legend>Organisation de la seance</legend>
          <label htmlFor="participants">
            Nombre de participants
            <select
              id="participants"
              name="participants"
              value={formState.participants}
              onChange={(event) => handleChange('participants', event.target.value as RegistrationFormState['participants'])}
            >
              <option value="3-5">3 a 5 lyceens</option>
              <option value="6-8">6 a 8 lyceens</option>
              <option value="9-12">9 a 12 lyceens</option>
            </select>
          </label>

          <label htmlFor="timeSlot">
            Creneau privilegie
            <input
              id="timeSlot"
              name="timeSlot"
              type="text"
              placeholder="Exemple : mercredi 10h-11h"
              value={formState.timeSlot}
              onChange={(event) => handleChange('timeSlot', event.target.value)}
              required
            />
            {errors.timeSlot && <span className="form__error">{errors.timeSlot}</span>}
          </label>
        </fieldset>

        <fieldset>
          <legend>Consentement</legend>
          <label htmlFor="consent" className="form__checkbox">
            <input
              id="consent"
              name="consent"
              type="checkbox"
              checked={formState.consent}
              onChange={(event) => handleChange('consent', event.target.checked)}
              required
            />
            Je consens a partager ces informations dans le cadre du suivi pedagogique de l'escape game.
          </label>
          {errors.consent && <span className="form__error">{errors.consent}</span>}
        </fieldset>

        <button type="submit" className="btn" disabled={mutation.isPending}>
          {mutation.isPending ? 'Enregistrement...' : "Enregistrer l'equipe"}
        </button>

        {mutation.isSuccess && !mutation.isPending && (
          <p className="form__success">
            Merci ! Votre equipe est pre-inscrite. La synchronisation avec le back-office sera activee prochainement.
          </p>
        )}

        {submissionError && <p className="form__error">{submissionError}</p>}
      </form>

      <DataProtectionNotice>
        <p>
          Besoin de modifier ou supprimer des informations ? Contactez-nous et nous traiterons votre demande dans un delai
          de 48 heures.
        </p>
      </DataProtectionNotice>
    </div>
  );
};

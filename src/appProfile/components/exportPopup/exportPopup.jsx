import {useEffect, useState} from 'react';
import {useContextSelector} from 'use-context-selector';

import {CLIENT_URL} from '../../../common/constants/env.js';
import {openLink} from '../../../common/util/helpers.js';
import {INFINITY_CREDITS} from '../../constants/credits.js';
import {ExportOptions} from '../../constants/exportOptions.js';
import {VIEW_PROFILE} from '../../constants/views.js';
import {Context} from '../../ContextWrapper.js';
import {exportCompany2LeadEngagement} from '../../lib/activeCampaign.js';
import {exportCompany} from '../../lib/company.js';
import {exportPeople, exportPeople2LeadEngagement} from '../../lib/people.js';
import {checkIsAccountFree} from '../../lib/user.js';
import {ExportPopupError} from './components/exportPopupError.jsx';
import {ExportPopupLeadEngagement} from './components/exportPopupLeadEnagagement.jsx';
import {ExportPopupMissingIntegration} from './components/exportPopupMissingIntegration.jsx';
import {ExportPopupNoAccess} from './components/exportPopupNoAccess.jsx';
import {ExportPopupProceedStep} from './components/exportPopupProceedStep.jsx';
import {ExportPopupSucceedStep} from './components/exportPopupSucceedStep.jsx';

const ExportPopupSteps = {
  PROCEED_STEP: 1,
  MODULE_STEP: 2,
  SUCCEED_STEP: 3,
  ERROR_STEP: 4,
  NO_ACCESS_STEP: 5,
  MISSING_INTEGRATION: 6,
};

export function ExportPopup() {
  const exportPopup = useContextSelector(Context, (c) => c.exportPopup);
  const exportPopupLeadEngagement = useContextSelector(Context, (c) => c.exportPopupLeadEngagement);
  const setExportPopup = useContextSelector(Context, (c) => c.setExportPopup);
  const setExportPopupLeadEngagement = useContextSelector(Context, (c) => c.setExportPopupLeadEngagement);
  const setPopupActive = useContextSelector(Context, (c) => c.setPopupActive);

  const companyId = useContextSelector(Context, (c) => c.company?.id);
  const peopleId = useContextSelector(Context, (c) => c.personnel?.id);
  const view = useContextSelector(Context, (c) => c.view);
  const selected = useContextSelector(Context, (c) => c.selected);
  const user = useContextSelector(Context, (c) => c.user);
  const refreshUser = useContextSelector(Context, (c) => c.refreshUser);
  const exportOption = useContextSelector(Context, (c) => c.exportOption);
  const integrations = useContextSelector(Context, (c) => c.integrations);

  const {acUrl, accountType, companyExportCount, contactExportCount, companyExportUsed, contactExportUsed} = user;

  const [step, setStep] = useState(ExportPopupSteps.PROCEED_STEP);
  const [error, setError] = useState('');
  const [isLeadEngagement, setIsLeadEngagement] = useState(
    exportPopupLeadEngagement && Boolean(acUrl) && accountType === 'BUSINESS_SUBSCRIBER',
  );

  useEffect(() => {
    setIsLeadEngagement(exportPopupLeadEngagement && Boolean(acUrl) && accountType === 'BUSINESS_SUBSCRIBER');
  }, [exportPopupLeadEngagement, acUrl, accountType]);

  useEffect(() => {
    if (checkIsAccountFree(accountType)) {
      setStep(ExportPopupSteps.NO_ACCESS_STEP);
    }
  }, [accountType]);

  useEffect(() => {
    if (
      (exportOption === ExportOptions.HUBSPOT && !integrations.hubspotAccount) ||
      (exportOption === ExportOptions.SALESFORCE && !integrations.salesforceAccount)
    ) {
      setStep(ExportPopupSteps.MISSING_INTEGRATION);
    }
  }, [exportOption, integrations]);

  const peopleIdFound = selected.find((p) => p === peopleId);
  const exportCount =
    view === VIEW_PROFILE ? 1 : !!peopleId && !peopleIdFound ? selected?.length + 1 : selected?.length;

  const checkIsEnoughCredits = () => {
    if (view === VIEW_PROFILE) {
      if (companyExportCount === INFINITY_CREDITS) {
        return true;
      }

      return companyExportUsed + 1 <= companyExportCount;
    }

    if (contactExportCount === INFINITY_CREDITS) {
      return true;
    }

    return contactExportUsed + (selected?.length || 0) <= contactExportCount;
  };

  const handleConfirmClick = async () => {
    setError('');

    if (!checkIsEnoughCredits()) {
      return setStep(ExportPopupSteps.NO_ACCESS_STEP);
    }

    let response;
    try {
      if (view === VIEW_PROFILE) {
        response = isLeadEngagement
          ? await exportCompany2LeadEngagement(companyId)
          : await exportCompany(companyId, exportOption);
      } else {
        let selectedRecords = selected;
        if (!!peopleId) {
          if (!selected.length) {
            selectedRecords = [peopleId];
          } else if (!selected.find((p) => p === peopleId)) {
            selectedRecords = [...selected, peopleId];
          }
        }

        response = isLeadEngagement
          ? await exportPeople2LeadEngagement(selectedRecords)
          : await exportPeople(selectedRecords, exportOption);
      }
    } catch (e) {
      setStep(ExportPopupSteps.ERROR_STEP);
      setError(e.toString() ?? 'Unknown error happened');
    }

    if (response?.success) {
      refreshUser();
      if (isLeadEngagement) {
        setStep(ExportPopupSteps.MODULE_STEP);
      } else {
        setStep(ExportPopupSteps.SUCCEED_STEP);
      }
    } else {
      setStep(ExportPopupSteps.ERROR_STEP);
      setError(response?.msg || 'Unknown error happened');
    }
  };

  const handleClose = () => {
    setExportPopup(false);
    setExportPopupLeadEngagement(false);
    setPopupActive(false);
    setStep(ExportPopupSteps.PROCEED_STEP);
    setError('');
  };

  const handleIntegration = () => {
    setExportPopup(false);
    setExportPopupLeadEngagement(false);
    setPopupActive(false);
    setError('');
    openLink({href: `${CLIENT_URL}/integrations`});
  };

  if (!exportPopup && !exportPopupLeadEngagement) {
    return null;
  }

  switch (step) {
    case ExportPopupSteps.PROCEED_STEP:
      return (
        <ExportPopupProceedStep
          exportCount={exportCount}
          handleConfirmClick={handleConfirmClick}
          handleClose={handleClose}
        />
      );

    case ExportPopupSteps.MODULE_STEP:
      return <ExportPopupLeadEngagement handleClose={handleClose} />;

    case ExportPopupSteps.SUCCEED_STEP:
      return <ExportPopupSucceedStep exportCount={exportCount} handleClose={handleClose} />;

    case ExportPopupSteps.NO_ACCESS_STEP:
      return <ExportPopupNoAccess handleClose={handleClose} />;

    case ExportPopupSteps.MISSING_INTEGRATION:
      return (
        <ExportPopupMissingIntegration
          integrationName={exportOption}
          handleClose={handleClose}
          handleConfirmClick={handleIntegration}
        />
      );

    default:
      return <ExportPopupError handleClose={handleClose} error={error} />;
  }
}

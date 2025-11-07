import './people.css';

import {useEffect, useState} from 'react';
import {useContextSelector} from 'use-context-selector';

import {Button} from '../../../common/components/button/button.jsx';
import {CompanyHeader} from '../../components/companyHeader/companyHeader.jsx';
import {ExportOptionsPopup} from '../../components/companyHeader/components/exportOptionsPopup.jsx';
import {PeopleHeader} from '../../components/companyHeader/peopleHeader.jsx';
import {FilterPanel} from '../../components/people/filterPanel/filterPanel.jsx';
import {NoPeopleData} from '../../components/people/filterPanel/noPeopleData.jsx';
import {EmailValidityFilterPanel} from '../../components/people/filterPanel/panels/emailValidityFilterPanel.jsx';
import {JobFunctionFilterPanel} from '../../components/people/filterPanel/panels/jobFunctionFilterPanel.jsx';
import {JobTitleFilterPanel} from '../../components/people/filterPanel/panels/jobTitleFilterPanel.jsx';
import {PeopleLocationFilterPanel} from '../../components/people/filterPanel/panels/peopleLocationFilterPanel.jsx';
import {PersonnelNameFilterPanel} from '../../components/people/filterPanel/panels/personnelNameFilterPanel.jsx';
import {SeniorityFilterPanel} from '../../components/people/filterPanel/panels/seniorityFilterPanel.jsx';
import {PeopleList} from '../../components/people/peopleList.jsx';
import {AccountType} from '../../constants/accountType.js';
import {FilterPanelType} from '../../constants/filterPanelType.js';
import {VIEW_PEOPLE} from '../../constants/views.js';
import {Context} from '../../ContextWrapper.js';
import {fetchPeople} from '../../lib/people.js';
import {viewEmail} from '../../lib/user.js';
import {openLink} from '../../../common/util/helpers.js';
import {CLIENT_URL} from '../../../common/constants/env.js';

export function People() {
  const company = useContextSelector(Context, (c) => c.company);
  const personnel = useContextSelector(Context, (c) => c.personnel);
  const selected = useContextSelector(Context, (c) => c.selected);
  const credit = useContextSelector(Context, (c) => c.user?.credit);
  const creditMonthly = useContextSelector(Context, (c) => c.user?.creditMonthly);
  const accountType = useContextSelector(Context, (c) => c.user?.accountType);
  const setSelected = useContextSelector(Context, (c) => c.setSelected);
  const setUserCredit = useContextSelector(Context, (c) => c.setUserCredit);
  const setPopupActive = useContextSelector(Context, (c) => c.setPopupActive);
  const popupActive = useContextSelector(Context, (c) => c.popupActive);

  const setShortlistPopup = useContextSelector(Context, (c) => c.setShortlistPopup);
  const setExportPopup = useContextSelector(Context, (c) => c.setExportPopup);
  const setExportPopupLeadEngagement = useContextSelector(Context, (c) => c.setExportPopupLeadEngagement);
  const setExportOption = useContextSelector(Context, (c) => c.setExportOption);
  const setUpgradePlanPopup = useContextSelector(Context, (c) => c.setUpgradePlanPopup);

  const {urlName, peopleData} = company;
  const {peopleList, peopleCount} = peopleData;

  const [filterPanelShown, setFilterPanelShown] = useState(false);
  const [filterPanelType, setFilterPanelType] = useState(null);
  const [filters, setFilters] = useState({});
  const [list, setList] = useState(peopleList);
  const [selectAll, setSelectAll] = useState(false);
  const [exportOptionsPopupShown, setExportOptionsPopupShown] = useState(false);
  const [count, setCount] = useState(peopleCount);

  useEffect(() => {
    setList(peopleList);
  }, [peopleList]);

  const handleSelectAll = () => {
    if (selectAll) {
      setSelected([]);
      setSelectAll(false);
    } else {
      const newSelected = new Set(selected);
      list.forEach((i) => newSelected.add(i.id));
      setSelected([...newSelected]);
      setSelectAll(true);
    }
  };

  const handleClearAll = () => handleFetch({});
  const handleOpenPanel = (filterPanelType) => {
    setFilterPanelShown(false);
    setFilterPanelType(filterPanelType);
    setPopupActive(true);
  };
  const handleOpenFilterPanel = () => {
    setFilterPanelShown(true);
    setFilterPanelType(null);
    setPopupActive(true);
  };
  const handleFilterPanelClose = () => {
    setFilterPanelShown(false);
    setFilterPanelType(null);
    setPopupActive(false);
  };
  const handleFetch = async (filters) => {
    const {count, list} = await fetchPeople(filters, urlName);
    setCount(count);
    setList(list);
    setFilters(filters);
  };
  const handleViewEmail = async (id) => {
    const response = await viewEmail(id);
    if (response?.success) {
      const newList = [...list];
      newList.forEach((i) => {
        if (i.id === id) {
          i.workEmail = response.content;
        }
      });
      setList(newList);
      setUserCredit(credit - 1);
    } else if (response?.msg === 'NOT_ENOUGH_CREDIT') {
      setUpgradePlanPopup(true);
      setPopupActive(true);
    }
  };

  const renderFilterPanel = () => {
    switch (filterPanelType) {
      case FilterPanelType.JOB_FUNCTION:
        return (
          <JobFunctionFilterPanel filters={filters} handleClose={handleFilterPanelClose} handleFetch={handleFetch} />
        );

      case FilterPanelType.PEOPLE_LOCATION:
        return (
          <PeopleLocationFilterPanel filters={filters} handleClose={handleFilterPanelClose} handleFetch={handleFetch} />
        );

      case FilterPanelType.JOB_TITLE:
        return <JobTitleFilterPanel filters={filters} handleClose={handleFilterPanelClose} handleFetch={handleFetch} />;

      case FilterPanelType.SENIORITY:
        return (
          <SeniorityFilterPanel filters={filters} handleClose={handleFilterPanelClose} handleFetch={handleFetch} />
        );

      case FilterPanelType.PERSONNEL_NAME:
        return (
          <PersonnelNameFilterPanel filters={filters} handleClose={handleFilterPanelClose} handleFetch={handleFetch} />
        );

      case FilterPanelType.EMAIL_VALIDITY:
        return (
          <EmailValidityFilterPanel filters={filters} handleClose={handleFilterPanelClose} handleFetch={handleFetch} />
        );

      default:
        return null;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleShortlistClick = () => {
    if (selected?.length) {
      setShortlistPopup(true);
      setPopupActive(true);
      setExportPopup(false);
      setExportOptionsPopupShown(false);
      scrollToTop();
    }
  };

  const handleExportClick = () => {
    if (selected?.length) {
      if (accountType === AccountType.BUSINESS_SUBSCRIBER) {
        setExportOptionsPopupShown(!exportOptionsPopupShown);
      } else {
        setExportPopup(true);
        setPopupActive(true);
      }
      setShortlistPopup(false);
    }
  };

  const handleDefaultExportClick = (option) => {
    setExportOption(option);
    setExportOptionsPopupShown(false);
    setExportPopup(true);
    setPopupActive(true);
    scrollToTop();
  };

  const handleLeadEngagementClick = () => {
    setExportOptionsPopupShown(false);
    setExportPopupLeadEngagement(true);
    setPopupActive(true);
    scrollToTop();
  };

  const openViewCharts = () => openLink({href: `${CLIENT_URL}/company/${company.urlName}#people`});

  return (
    <>
      {!!personnel?.id && (
        <PeopleHeader
          people={personnel}
          credit={credit}
          creditMonthly={creditMonthly}
          handleViewEmail={handleViewEmail}
        />
      )}
      <FilterPanel
        accountType={accountType}
        filters={filters}
        shown={filterPanelShown}
        handleClearAll={handleClearAll}
        handleOpenPanel={handleOpenPanel}
        handleClose={handleFilterPanelClose}
      />
      {renderFilterPanel()}

      <div className={'people-container'}>
        <div className={'people-count'}>{count > 0 ? `${count} People` : ''}</div>
        <div className={'people-btn-block'}>
          <div className={`people-btn ${!!popupActive && 'popup-active'}`} onClick={handleSelectAll}>
            {!selectAll && <img className={'people-icon'} src="/images/icons/select-all.svg" />}
            {selectAll && <img className={'people-icon'} src="/images/icons/remove-icon.svg" />}
            <div className={'btn-label'}>{selectAll ? 'Clear All' : 'Select All'}</div>
          </div>
          <div
            className={`people-btn ${!!popupActive && 'popup-active'}`}
            onClick={() => handleOpenPanel(FilterPanelType.JOB_FUNCTION)}
          >
            <img className={'people-icon'} src="/images/icons/filter-job.svg" />
            <div className={'btn-label'}>Filter Job Function</div>
          </div>
          <div className={`people-btn ${!!popupActive && 'popup-active'}`} onClick={() => handleOpenFilterPanel()}>
            <img className={'people-icon'} src="/images/icons/more-people.svg" />
            <div className={'btn-label'}>More</div>
          </div>
        </div>

        {Boolean(list.length) ? (
          <>
            <PeopleList
              accountType={accountType}
              credit={credit}
              creditMonthly={creditMonthly}
              urlName={urlName}
              list={list}
              selected={selected}
              setSelected={setSelected}
              handleViewEmail={handleViewEmail}
            />
            <Button className={'people-view-charts'} text={'View Charts'} onClick={() => openViewCharts()}>
              <img className={'people-view-icon'} src="/images/icons/open-external-white.svg" />
            </Button>
          </>
        ) : (
          <NoPeopleData />
        )}
      </div>
      {selected.length > 0 && !popupActive && (
        <div className={'people-actions-popup'}>
          <div className={'people-actions-container'}>
            {exportOptionsPopupShown && (
              <ExportOptionsPopup
                className={'people-export-options'}
                handleDefaultExportClick={handleDefaultExportClick}
                handleLeadEngagementClick={handleLeadEngagementClick}
              />
            )}
            <div className={'people-selected-records'}>
              You’ve selected{' '}
              {selected.length > 1 ? `${selected.length} personnel records` : `${selected.length} personnel record`}
            </div>
            <Button className={'people-export-records'} onClick={handleExportClick}>
              <img src="/images/icons/export-leads.svg" />
              <span className={'action-label'}>Export</span>
            </Button>
            <Button className={'people-shortlist-records'} onClick={handleShortlistClick}>
              <img src="/images/icons/add-shortlist-white.svg" />
              <span className={'action-label'}>Add to Shortlist</span>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}

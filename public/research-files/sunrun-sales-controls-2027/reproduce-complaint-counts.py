"""Reproduce the SCR counts from an Illinois Shines source workbook.
Usage: python reproduce-complaint-counts.py path/to/original.xlsx
Requires openpyxl. Preserve the exact original December 2026 snapshot for repeatability.
"""
import sys, hashlib, csv, collections, pathlib
import openpyxl
SOURCE_URL='https://illinoisshines.com/wp-content/uploads/2026/12/Consumer-Complaint-Report_2025_12_14.xlsx'
SHA256='75bad1deb74dc798304d4e1beb4863b0af732305303b2cc491bf0cb054f796a5'
COMPANY='Sunrun Installation Services Inc. (ID #101)'
path=pathlib.Path(sys.argv[1])
digest=hashlib.sha256(path.read_bytes()).hexdigest()
print('SHA256:',digest)
if digest!=SHA256: print('WARNING: workbook differs from December 2026 snapshot; results may differ.')
sheet=openpyxl.load_workbook(path,read_only=True,data_only=True)['Complaints']
head=next(sheet.values)
assert head==('DG or Community Solar','Date','Company','Role','Subject','Status','Sub-Status'),head
rows=[r for r in sheet.iter_rows(min_row=2,values_only=True) if r[2]==COMPANY and r[3]=='Approved Vendor']
assert all(r[1] is not None for r in rows)
years=collections.Counter(r[1].year for r in rows)
statuses=collections.Counter((r[1].year,r[5]) for r in rows)
print('Matching rows:',len(rows),'Latest date:',max(r[1].date() for r in rows))
print('Counts by year:',dict(sorted(years.items())))
print('Counts by 2026 status:',{s:statuses[2026,s] for s in ('Under Investigation','Resolved','Closed','Reopened')})
fields=['complaint_type','date','company','role','subject','status','sub_status']
with open('sunrun-il-complaint-extract.csv','w',newline='',encoding='utf-8') as f:
    w=csv.writer(f); w.writerow(fields)
    for r in rows:w.writerow((r[0],r[1].date().isoformat(),*r[2:]))
with open('sunrun-il-complaint-summary.csv','w',newline='',encoding='utf-8') as f:
    w=csv.writer(f);w.writerow(['year','entries','under_investigation','resolved','closed','reopened'])
    for y in sorted(years):
        w.writerow([y,years[y],*[statuses[y,s] for s in ('Under Investigation','Resolved','Closed','Reopened')]])
if digest==SHA256:
    assert [years[y] for y in (2024,2025,2026)]==[64,83,189]
    assert [statuses[2026,s] for s in ('Under Investigation','Resolved','Closed','Reopened')]==[84,66,36,3]

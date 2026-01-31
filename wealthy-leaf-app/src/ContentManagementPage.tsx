import React, { useState, useEffect } from 'react';

interface Content {
  id: string;
  title: string;
  type: 'article' | 'news' | 'guide' | 'video' | 'infographic';
  category: string;
  status: 'draft' | 'published' | 'archived';
  author: string;
  publishDate: string;
  views: number;
  tags: string[];
  excerpt: string;
}

interface ContentStats {
  totalContent: number;
  published: number;
  drafts: number;
  totalViews: number;
}

const ContentManagementPage: React.FC = () => {
  const [contents, setContents] = useState<Content[]>([]);
  const [stats, setStats] = useState<ContentStats>({ totalContent: 0, published: 0, drafts: 0, totalViews: 0 });
  const [selectedContent, setSelectedContent] = useState<Content | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'articles' | 'news' | 'guides'>('all');
  const [filters, setFilters] = useState({
    status: 'all',
    category: 'all',
    searchTerm: ''
  });

  const [newContent, setNewContent] = useState({
    title: '',
    type: 'article' as Content['type'],
    category: '',
    excerpt: '',
    tags: [] as string[]
  });

  useEffect(() => {
    // Load demo content
    const demoContent: Content[] = [
      {
        id: '1',
        title: 'Understanding SIP: A Beginner\'s Guide to Systematic Investment Plans',
        type: 'guide',
        category: 'Investment Basics',
        status: 'published',
        author: 'Rajesh Kumar',
        publishDate: '2024-03-15',
        views: 15420,
        tags: ['SIP', 'Mutual Funds', 'Beginner'],
        excerpt: 'Learn the fundamentals of SIP investing and how it can help you build wealth systematically over time.'
      },
      {
        id: '2',
        title: 'Market Update: Equity Funds Show Strong Performance in Q1 2024',
        type: 'news',
        category: 'Market News',
        status: 'published',
        author: 'Priya Sharma',
        publishDate: '2024-03-20',
        views: 8750,
        tags: ['Market Update', 'Equity Funds', 'Performance'],
        excerpt: 'Equity mutual funds delivered impressive returns in the first quarter, outperforming benchmarks significantly.'
      },
      {
        id: '3',
        title: 'Tax Planning with ELSS Funds: Maximize Your Savings',
        type: 'article',
        category: 'Tax Planning',
        status: 'published',
        author: 'Amit Patel',
        publishDate: '2024-03-18',
        views: 12300,
        tags: ['ELSS', 'Tax Saving', '80C'],
        excerpt: 'Discover how ELSS funds can help you save taxes while building long-term wealth through equity investments.'
      },
      {
        id: '4',
        title: 'Debt Fund Strategies for Conservative Investors',
        type: 'guide',
        category: 'Investment Strategy',
        status: 'draft',
        author: 'Sunita Reddy',
        publishDate: '2024-03-25',
        views: 0,
        tags: ['Debt Funds', 'Conservative', 'Strategy'],
        excerpt: 'A comprehensive guide to debt fund investing for risk-averse investors seeking stable returns.'
      },
      {
        id: '5',
        title: 'Video: How to Choose the Right Mutual Fund',
        type: 'video',
        category: 'Educational',
        status: 'published',
        author: 'Vikram Singh',
        publishDate: '2024-03-22',
        views: 25600,
        tags: ['Fund Selection', 'Video Tutorial', 'Beginner'],
        excerpt: 'A step-by-step video guide on selecting the right mutual funds based on your investment goals.'
      },
      {
        id: '6',
        title: 'Infographic: Asset Allocation by Age Groups',
        type: 'infographic',
        category: 'Investment Planning',
        status: 'published',
        author: 'Design Team',
        publishDate: '2024-03-19',
        views: 9800,
        tags: ['Asset Allocation', 'Age-based', 'Infographic'],
        excerpt: 'Visual guide showing recommended asset allocation strategies for different age groups and life stages.'
      },
      {
        id: '7',
        title: 'RBI Policy Impact on Debt Mutual Funds',
        type: 'news',
        category: 'Market News',
        status: 'published',
        author: 'Economic Desk',
        publishDate: '2024-03-21',
        views: 6750,
        tags: ['RBI Policy', 'Debt Funds', 'Interest Rates'],
        excerpt: 'Analysis of how recent RBI monetary policy changes are affecting debt mutual fund performance.'
      },
      {
        id: '8',
        title: 'Goal-Based Investing: Planning for Your Child\'s Education',
        type: 'article',
        category: 'Financial Planning',
        status: 'draft',
        author: 'Meera Joshi',
        publishDate: '2024-03-28',
        views: 0,
        tags: ['Goal Planning', 'Education', 'Child Future'],
        excerpt: 'Strategic approach to investing for your child\'s education expenses using mutual funds.'
      }
    ];

    setContents(demoContent);
    
    // Calculate stats
    const totalViews = demoContent.reduce((sum, content) => sum + content.views, 0);
    const published = demoContent.filter(c => c.status === 'published').length;
    const drafts = demoContent.filter(c => c.status === 'draft').length;
    
    setStats({
      totalContent: demoContent.length,
      published,
      drafts,
      totalViews
    });
  }, []);

  const getFilteredContent = () => {
    return contents.filter(content => {
      const matchesTab = activeTab === 'all' || 
        (activeTab === 'articles' && content.type === 'article') ||
        (activeTab === 'news' && content.type === 'news') ||
        (activeTab === 'guides' && content.type === 'guide');
      
      const matchesStatus = filters.status === 'all' || content.status === filters.status;
      const matchesCategory = filters.category === 'all' || content.category === filters.category;
      const matchesSearch = content.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
        content.tags.some(tag => tag.toLowerCase().includes(filters.searchTerm.toLowerCase()));
      
      return matchesTab && matchesStatus && matchesCategory && matchesSearch;
    });
  };

  const handleCreateContent = () => {
    if (newContent.title && newContent.category) {
      const content: Content = {
        id: (contents.length + 1).toString(),
        title: newContent.title,
        type: newContent.type,
        category: newContent.category,
        status: 'draft',
        author: 'Current User',
        publishDate: new Date().toISOString().split('T')[0],
        views: 0,
        tags: newContent.tags,
        excerpt: newContent.excerpt
      };
      setContents([...contents, content]);
      setNewContent({ title: '', type: 'article', category: '', excerpt: '', tags: [] });
      setShowCreateModal(false);
    }
  };

  const toggleContentStatus = (contentId: string) => {
    setContents(contents.map(content => {
      if (content.id === contentId) {
        const newStatus = content.status === 'published' ? 'draft' : 'published';
        return { ...content, status: newStatus };
      }
      return content;
    }));
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case 'published': return 'bg-success';
      case 'draft': return 'bg-warning';
      case 'archived': return 'bg-secondary';
      default: return 'bg-secondary';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'article': return 'fas fa-file-alt';
      case 'news': return 'fas fa-newspaper';
      case 'guide': return 'fas fa-book';
      case 'video': return 'fas fa-video';
      case 'infographic': return 'fas fa-chart-bar';
      default: return 'fas fa-file';
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">
          <i className="fas fa-file-alt text-primary me-2"></i>
          Content Management System
        </h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowCreateModal(true)}
        >
          <i className="fas fa-plus me-2"></i>Create Content
        </button>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card bg-gradient-primary text-white">
            <div className="card-body text-center">
              <h3>{stats.totalContent}</h3>
              <p className="mb-0">Total Content</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-gradient-success text-white">
            <div className="card-body text-center">
              <h3>{stats.published}</h3>
              <p className="mb-0">Published</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-gradient-warning text-white">
            <div className="card-body text-center">
              <h3>{stats.drafts}</h3>
              <p className="mb-0">Drafts</p>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-gradient-info text-white">
            <div className="card-body text-center">
              <h3>{stats.totalViews.toLocaleString()}</h3>
              <p className="mb-0">Total Views</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <ul className="nav nav-tabs mb-4">
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Content ({contents.length})
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'articles' ? 'active' : ''}`}
            onClick={() => setActiveTab('articles')}
          >
            Articles ({contents.filter(c => c.type === 'article').length})
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'news' ? 'active' : ''}`}
            onClick={() => setActiveTab('news')}
          >
            News ({contents.filter(c => c.type === 'news').length})
          </button>
        </li>
        <li className="nav-item">
          <button 
            className={`nav-link ${activeTab === 'guides' ? 'active' : ''}`}
            onClick={() => setActiveTab('guides')}
          >
            Guides ({contents.filter(c => c.type === 'guide').length})
          </button>
        </li>
      </ul>

      {/* Filters */}
      <div className="row mb-4">
        <div className="col-md-3">
          <select 
            className="form-select"
            value={filters.status}
            onChange={(e) => setFilters({...filters, status: e.target.value})}
          >
            <option value="all">All Status</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>
        <div className="col-md-3">
          <select 
            className="form-select"
            value={filters.category}
            onChange={(e) => setFilters({...filters, category: e.target.value})}
          >
            <option value="all">All Categories</option>
            <option value="Investment Basics">Investment Basics</option>
            <option value="Market News">Market News</option>
            <option value="Tax Planning">Tax Planning</option>
            <option value="Investment Strategy">Investment Strategy</option>
            <option value="Educational">Educational</option>
            <option value="Financial Planning">Financial Planning</option>
          </select>
        </div>
        <div className="col-md-6">
          <input 
            type="text"
            className="form-control"
            placeholder="Search content by title or tags..."
            value={filters.searchTerm}
            onChange={(e) => setFilters({...filters, searchTerm: e.target.value})}
          />
        </div>
      </div>

      {/* Content List */}
      <div className="row">
        <div className={selectedContent ? "col-lg-8" : "col-12"}>
          <div className="card">
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table table-hover mb-0" style={{ minWidth: '800px' }}>
                  <thead className="table-light">
                    <tr>
                      <th style={{ width: '40%' }}>Content</th>
                      <th style={{ width: '10%' }}>Type</th>
                      <th style={{ width: '15%' }}>Category</th>
                      <th style={{ width: '10%' }}>Status</th>
                      <th style={{ width: '10%' }}>Views</th>
                      <th style={{ width: '15%' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {getFilteredContent().map(content => (
                      <tr key={content.id}>
                        <td>
                          <div className="d-flex align-items-center">
                            <i className={`${getTypeIcon(content.type)} text-primary me-2 flex-shrink-0`}></i>
                            <div className="flex-grow-1 min-width-0">
                              <div className="fw-bold text-truncate" title={content.title}>
                                {content.title}
                              </div>
                              <small className="text-muted">
                                By {content.author} • {content.publishDate}
                              </small>
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="badge bg-light text-dark text-capitalize">
                            {content.type}
                          </span>
                        </td>
                        <td>
                          <span className="text-truncate d-inline-block" style={{ maxWidth: '120px' }} title={content.category}>
                            {content.category}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${getStatusBadgeClass(content.status)} text-capitalize`}>
                            {content.status}
                          </span>
                        </td>
                        <td className="text-end">
                          {content.views.toLocaleString()}
                        </td>
                        <td>
                          <div className="btn-group btn-group-sm">
                            <button 
                              className="btn btn-outline-primary"
                              onClick={() => setSelectedContent(content)}
                              title="View Details"
                            >
                              <i className="fas fa-eye"></i>
                            </button>
                            <button 
                              className="btn btn-outline-success"
                              onClick={() => toggleContentStatus(content.id)}
                              title={content.status === 'published' ? 'Unpublish' : 'Publish'}
                            >
                              <i className={`fas ${content.status === 'published' ? 'fa-pause' : 'fa-play'}`}></i>
                            </button>
                            <button 
                              className="btn btn-outline-secondary"
                              title="Edit"
                            >
                              <i className="fas fa-edit"></i>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {selectedContent && (
          <div className="col-lg-4">
            <div className="card">
              <div className="card-header">
                <div className="d-flex justify-content-between align-items-center">
                  <h6 className="mb-0">Content Preview</h6>
                  <button 
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => setSelectedContent(null)}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <h6 className="text-break">{selectedContent.title}</h6>
                  <p className="text-muted small">{selectedContent.excerpt}</p>
                </div>
                <div className="mb-3">
                  <div className="row">
                    <div className="col-6">
                      <strong>Category:</strong><br/>
                      <span className="text-muted">{selectedContent.category}</span>
                    </div>
                    <div className="col-6">
                      <strong>Type:</strong><br/>
                      <span className="text-muted text-capitalize">{selectedContent.type}</span>
                    </div>
                  </div>
                </div>
                <div className="mb-3">
                  <div className="row">
                    <div className="col-6">
                      <strong>Author:</strong><br/>
                      <span className="text-muted">{selectedContent.author}</span>
                    </div>
                    <div className="col-6">
                      <strong>Views:</strong><br/>
                      <span className="text-muted">{selectedContent.views.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
                <div className="mb-3">
                  <strong>Published:</strong><br/>
                  <span className="text-muted">{selectedContent.publishDate}</span>
                </div>
                <div className="mb-3">
                  <strong>Tags:</strong>
                  <div className="mt-2">
                    {selectedContent.tags.map(tag => (
                      <span key={tag} className="badge bg-primary me-1 mb-1">{tag}</span>
                    ))}
                  </div>
                </div>
                <div className="d-grid gap-2">
                  <button className="btn btn-primary btn-sm">
                    <i className="fas fa-edit me-2"></i>Edit Content
                  </button>
                  <button 
                    className={`btn btn-sm ${selectedContent.status === 'published' ? 'btn-warning' : 'btn-success'}`}
                    onClick={() => toggleContentStatus(selectedContent.id)}
                  >
                    <i className={`fas ${selectedContent.status === 'published' ? 'fa-pause' : 'fa-play'} me-2`}></i>
                    {selectedContent.status === 'published' ? 'Unpublish' : 'Publish'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create Content Modal */}
      {showCreateModal && (
        <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Create New Content</h5>
                <button 
                  className="btn-close"
                  onClick={() => setShowCreateModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row">
                  <div className="col-md-8">
                    <div className="mb-3">
                      <label className="form-label">Title</label>
                      <input 
                        type="text"
                        className="form-control"
                        value={newContent.title}
                        onChange={(e) => setNewContent({...newContent, title: e.target.value})}
                        placeholder="Enter content title"
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Excerpt</label>
                      <textarea 
                        className="form-control"
                        rows={3}
                        value={newContent.excerpt}
                        onChange={(e) => setNewContent({...newContent, excerpt: e.target.value})}
                        placeholder="Brief description of the content"
                      ></textarea>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="mb-3">
                      <label className="form-label">Type</label>
                      <select 
                        className="form-select"
                        value={newContent.type}
                        onChange={(e) => setNewContent({...newContent, type: e.target.value as Content['type']})}
                      >
                        <option value="article">Article</option>
                        <option value="news">News</option>
                        <option value="guide">Guide</option>
                        <option value="video">Video</option>
                        <option value="infographic">Infographic</option>
                      </select>
                    </div>
                    <div className="mb-3">
                      <label className="form-label">Category</label>
                      <input 
                        type="text"
                        className="form-control"
                        value={newContent.category}
                        onChange={(e) => setNewContent({...newContent, category: e.target.value})}
                        placeholder="Content category"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setShowCreateModal(false)}
                >
                  Cancel
                </button>
                <button 
                  className="btn btn-primary"
                  onClick={handleCreateContent}
                >
                  Create Content
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContentManagementPage;